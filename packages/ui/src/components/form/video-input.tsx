import React from "react"
import { useEffect, useState, useRef } from "react"
import {
  Video,
  X,
  Maximize2,
  Trash2,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  RotateCw,
  Download,
  Play,
  Pause,
  Volume2,
  VolumeX,
} from "lucide-react"
import { cn } from "../../lib/utils"
import { Button, Slider, Dialog, DialogContent, Input } from "../../index";

interface VideoInputProps {
  iconImage?: React.ReactNode
  value?: string | File
  onChange?: (file?: File) => void
  label?: string
  className?: string
  width?: number
  height?: number
  acceptedFormats?: string
  [key: string]: any
}

export const VideoInput: React.FC<VideoInputProps> = ({
  iconImage,
  label = "Select a Video",
  value,
  onChange,
  className,
  width = 1000,
  height = 500,
  acceptedFormats = "video/mp4, video/webm, video/quicktime",
  ...rest
}) => {
  const [preview, setPreview] = useState<string>("")
  const [showFullPreview, setShowFullPreview] = useState(false)
  const [zoom, setZoom] = useState(1)
  const [rotation, setRotation] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const videoRef = useRef<HTMLVideoElement>(null)
  const fullVideoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (typeof value === "string") {
      setPreview(value)
    } else if (value instanceof File) {
      const displayUrl = URL.createObjectURL(value)
      setPreview(displayUrl)

      return () => URL.revokeObjectURL(displayUrl)
    }
  }, [value])

  useEffect(() => {
    if (!showFullPreview) {
      setZoom(1)
      setRotation(0)
    }
  }, [showFullPreview])

  useEffect(() => {
    const videoElement = showFullPreview ? fullVideoRef.current : videoRef.current

    if (videoElement) {
      if (isPlaying) {
        videoElement.play().catch((err) => {
          setIsPlaying(false)
        })
      } else {
        videoElement.pause()
      }
    }
  }, [isPlaying, showFullPreview])

  useEffect(() => {
    const videoElement = showFullPreview ? fullVideoRef.current : videoRef.current
    if (videoElement) {
      videoElement.muted = isMuted
    }
  }, [isMuted, showFullPreview])

  const handleTimeUpdate = () => {
    const videoElement = showFullPreview ? fullVideoRef.current : videoRef.current
    if (videoElement) {
      setCurrentTime(videoElement.currentTime)
      if (videoElement.ended) {
        setIsPlaying(false)
      }
    }
  }

  const handleLoadedMetadata = () => {
    const videoElement = showFullPreview ? fullVideoRef.current : videoRef.current
    if (videoElement) {
      setDuration(videoElement.duration)
    }
  }

  const handleSeek = (value: number[]) => {
    const videoElement = showFullPreview ? fullVideoRef.current : videoRef.current
    if (videoElement) {
      videoElement.currentTime = value[0]
      setCurrentTime(value[0])
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file && file.type.startsWith("video/")) {
      // Revoke any existing object URL to prevent memory leaks
      if (preview && preview.startsWith("blob:")) {
        URL.revokeObjectURL(preview)
      }

      const objectUrl = URL.createObjectURL(file)
      setPreview(objectUrl)
      onChange?.(file)
      setIsPlaying(false)
      setCurrentTime(0)
      setDuration(0)
    } else {
      setPreview("")
      onChange?.(undefined)
    }
  }

  const handleRemoveVideo = (e: React.MouseEvent) => {
    e.stopPropagation()
    e.preventDefault()
    setPreview("")
    onChange?.(undefined)
    setIsPlaying(false)
    setCurrentTime(0)
    setDuration(0)

    // Reset the file input value to allow re-selecting the same file
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement
    if (fileInput) {
      fileInput.value = ""
    }
  }

  const handleExpandVideo = (e: React.MouseEvent) => {
    e.stopPropagation()
    e.preventDefault()
    setShowFullPreview(true)
  }

  const togglePlay = (e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation()
      e.preventDefault()
    }
    setIsPlaying(!isPlaying)
  }

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation()
    e.preventDefault()
    setIsMuted(!isMuted)
  }

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.25, 3))
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.25, 0.5))
  const handleResetZoom = () => {
    setZoom(1)
    setRotation(0)
  }
  const handleRotate = () => setRotation((prev) => (prev + 90) % 360)

  const handleDownload = () => {
    if (!preview) return
    const link = document.createElement("a")
    link.href = preview
    link.download = `video-${Date.now()}.mp4`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  useEffect(() => {
    return () => {
      // Clean up object URLs when component unmounts
      if (preview && preview.startsWith("blob:")) {
        URL.revokeObjectURL(preview)
      }
    }
  }, [preview])

  return (
    <div className="space-y-2">
      <label
        className={cn(
          "relative block border-2 border-dashed rounded-lg w-full h-96 group text-center hover:border-primary focus-within:border-primary transition-all duration-300 ease-in-out cursor-pointer overflow-hidden",
          className,
        )}
      >
        {preview ? (
          <div className="relative w-full h-full">
            <video
              ref={videoRef}
              src={preview}
              className="object-contain w-full h-full bg-black"
              width={width}
              height={height}
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              onClick={togglePlay}
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
              {!isPlaying && (
                <Button
                  type="button"
                  size="icon"
                  variant="secondary"
                  className="rounded-full bg-white/90 hover:bg-white text-gray-800 h-16 w-16"
                  onClick={togglePlay}
                >
                  <Play className="h-8 w-8" />
                </Button>
              )}
            </div>

            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-4 py-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8 text-white hover:bg-white/10"
                    onClick={togglePlay}
                  >
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </Button>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8 text-white hover:bg-white/10"
                    onClick={toggleMute}
                  >
                    {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </Button>
                  <span className="text-xs text-white">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8 text-white hover:bg-white/10"
                    onClick={handleExpandVideo}
                  >
                    <Maximize2 className="h-4 w-4" />
                  </Button>
                  <Button
                    type="button"
                    size="icon"
                    variant="destructive"
                    className="h-8 w-8"
                    onClick={handleRemoveVideo}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="px-2">
                <Slider
                  defaultValue={[0]}
                  max={duration || 100}
                  step={0.1}
                  value={[currentTime]}
                  onValueChange={handleSeek}
                  className="cursor-pointer"
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full p-6 bg-muted/20">
            <div className="w-20 h-20 rounded-full bg-muted/30 flex items-center justify-center mb-4">
              {iconImage || <Video className="h-10 w-10 text-muted-foreground" />}
            </div>
            <p className="text-sm text-muted-foreground mb-2">{label}</p>
            <p className="text-xs text-muted-foreground max-w-xs text-center">
              Drag and drop a file here or click to select one (MP4, WebM, MOV)
            </p>
          </div>
        )}
        <Input  type="file" id="file-upload"className="hidden" accept={acceptedFormats} onChange={handleFileChange} {...rest} />
      </label>

      <Dialog open={showFullPreview} onOpenChange={setShowFullPreview}>
        <DialogContent className="max-w-4xl p-1 bg-black/90">
          <div className="relative w-full h-[80vh] overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center overflow-auto">
              {preview && (
                <div
                  style={{
                    transform: `scale(${zoom}) rotate(${rotation}deg)`,
                    transition: "transform 0.2s ease",
                  }}
                >
                  <video
                    ref={fullVideoRef}
                    src={preview}
                    className="object-contain"
                    width={1200}
                    height={800}
                    onTimeUpdate={handleTimeUpdate}
                    onLoadedMetadata={handleLoadedMetadata}
                    onClick={togglePlay}
                  />
                </div>
              )}
            </div>
            <div className="absolute top-2 right-2 flex gap-2">
              <Button
                type="button"
                size="icon"
                variant="outline"
                className="rounded-full bg-black/50 hover:bg-black/70 border-none text-white"
                onClick={() => setShowFullPreview(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="absolute bottom-20 left-0 right-0 px-4">
              <Slider
                defaultValue={[0]}
                max={duration || 100}
                step={0.1}
                value={[currentTime]}
                onValueChange={handleSeek}
                className="cursor-pointer"
              />
              <div className="flex justify-between text-xs text-white mt-1">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 bg-black/50 p-2 rounded-full">
              <Button
                type="button"
                size="icon"
                variant="outline"
                className="rounded-full bg-black/50 hover:bg-black/70 border-none text-white h-8 w-8"
                onClick={togglePlay}
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </Button>
              <Button
                type="button"
                size="icon"
                variant="outline"
                className="rounded-full bg-black/50 hover:bg-black/70 border-none text-white h-8 w-8"
                onClick={toggleMute}
              >
                {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </Button>
              <Button
                type="button"
                size="icon"
                variant="outline"
                className="rounded-full bg-black/50 hover:bg-black/70 border-none text-white h-8 w-8"
                onClick={handleZoomOut}
              >
                <ZoomOut className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                size="icon"
                variant="outline"
                className="rounded-full bg-black/50 hover:bg-black/70 border-none text-white h-8 w-8"
                onClick={handleResetZoom}
              >
                <RotateCcw className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                size="icon"
                variant="outline"
                className="rounded-full bg-black/50 hover:bg-black/70 border-none text-white h-8 w-8"
                onClick={handleZoomIn}
              >
                <ZoomIn className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                size="icon"
                variant="outline"
                className="rounded-full bg-black/50 hover:bg-black/70 border-none text-white h-8 w-8"
                onClick={handleRotate}
              >
                <RotateCw className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                size="icon"
                variant="outline"
                className="rounded-full bg-black/50 hover:bg-black/70 border-none text-white h-8 w-8"
                onClick={handleDownload}
              >
                <Download className="h-4 w-4" />
              </Button>
            </div>
            <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 bg-black/50 px-2 py-1 rounded text-xs text-white">
              {Math.round(zoom * 100)}% | {rotation}°
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
