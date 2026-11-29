import Foundation
import AVFoundation
import CoreVideo
let input=URL(fileURLWithPath:CommandLine.arguments[1]);let output=URL(fileURLWithPath:CommandLine.arguments[2])
let asset=AVURLAsset(url:input);let track=asset.tracks(withMediaType:.video).first!
let bounds=CGRect(origin:.zero,size:track.naturalSize).applying(track.preferredTransform)
let scale=min(720/abs(bounds.width),1280/abs(bounds.height),1.0)
let width=Int((abs(bounds.width)*scale/2).rounded())*2;let height=Int((abs(bounds.height)*scale/2).rounded())*2
try? FileManager.default.removeItem(at:output)
let reader=try AVAssetReader(asset:asset);let writer=try AVAssetWriter(outputURL:output,fileType:.mp4);writer.shouldOptimizeForNetworkUse=true
let composition=AVMutableVideoComposition();composition.renderSize=CGSize(width:width,height:height);composition.frameDuration=CMTime(value:1,timescale:30)
let instruction=AVMutableVideoCompositionInstruction();instruction.timeRange=CMTimeRange(start:.zero,duration:asset.duration)
let layer=AVMutableVideoCompositionLayerInstruction(assetTrack:track)
let transform=track.preferredTransform.concatenating(CGAffineTransform(translationX:-bounds.origin.x,y:-bounds.origin.y)).concatenating(CGAffineTransform(scaleX:scale,y:scale))
layer.setTransform(transform,at:.zero);instruction.layerInstructions=[layer];composition.instructions=[instruction]
let videoOutput=AVAssetReaderVideoCompositionOutput(videoTracks:[track],videoSettings:[kCVPixelBufferPixelFormatTypeKey as String:kCVPixelFormatType_420YpCbCr8BiPlanarVideoRange]);videoOutput.videoComposition=composition;reader.add(videoOutput)
let videoInput=AVAssetWriterInput(mediaType:.video,outputSettings:[AVVideoCodecKey:AVVideoCodecType.h264,AVVideoWidthKey:width,AVVideoHeightKey:height,AVVideoCompressionPropertiesKey:[AVVideoAverageBitRateKey:1_400_000,AVVideoMaxKeyFrameIntervalKey:60,AVVideoProfileLevelKey:AVVideoProfileLevelH264HighAutoLevel]])
writer.add(videoInput)
var pairs:[(AVAssetReaderOutput,AVAssetWriterInput)]=[(videoOutput,videoInput)]
if let audio=asset.tracks(withMediaType:.audio).first {
 let audioOutput=AVAssetReaderTrackOutput(track:audio,outputSettings:[AVFormatIDKey:kAudioFormatLinearPCM,AVSampleRateKey:44100,AVNumberOfChannelsKey:2,AVLinearPCMBitDepthKey:16,AVLinearPCMIsFloatKey:false,AVLinearPCMIsBigEndianKey:false,AVLinearPCMIsNonInterleaved:false]);reader.add(audioOutput)
 let audioInput=AVAssetWriterInput(mediaType:.audio,outputSettings:[AVFormatIDKey:kAudioFormatMPEG4AAC,AVSampleRateKey:44100,AVNumberOfChannelsKey:2,AVEncoderBitRateKey:96000]);writer.add(audioInput);pairs.append((audioOutput,audioInput))
}
guard writer.startWriting(),reader.startReading() else {fatalError("Failed to start: \(String(describing:writer.error)) \(String(describing:reader.error))")}
writer.startSession(atSourceTime:.zero)
let group=DispatchGroup()
for (i,pair) in pairs.enumerated() {
 group.enter();let (readerOutput,writerInput)=pair
 writerInput.requestMediaDataWhenReady(on:DispatchQueue(label:"encode-\(i)")) {
  while writerInput.isReadyForMoreMediaData {
   if let sample=readerOutput.copyNextSampleBuffer(){if !writerInput.append(sample){print("Append error: \(String(describing:writer.error))");writerInput.markAsFinished();group.leave();return}}
   else{writerInput.markAsFinished();group.leave();return}
  }
 }
}
group.wait();let done=DispatchSemaphore(value:0);writer.finishWriting{done.signal()};done.wait()
if writer.status != .completed {fatalError("Encode failed: \(String(describing:writer.error)) \(String(describing:reader.error))")}
// AVFoundation can leave a pre-optimization sidecar; retain only the final output.
for file in (try? FileManager.default.contentsOfDirectory(at:output.deletingLastPathComponent(),includingPropertiesForKeys:nil)) ?? [] {
 if file.lastPathComponent.hasPrefix(output.lastPathComponent+".sb-") {try? FileManager.default.removeItem(at:file)}
}
print("Encoded \(width)x\(height): \(output.lastPathComponent)")
