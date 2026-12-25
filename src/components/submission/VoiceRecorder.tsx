"use client";

import { useEffect, useRef, useState } from "react";
import { Mic, Square, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface VoiceRecorderProps {
  onRecordingReady: (file: File | null, durationSeconds: number | null) => void;
}

export function VoiceRecorder({ onRecordingReady }: VoiceRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [previewUrl]);

  async function startRecording() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      startTimeRef.current = Date.now();
      setElapsedSeconds(0);

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        if (timerRef.current) clearInterval(timerRef.current);

        const duration = Math.max(
          1,
          Math.round((Date.now() - startTimeRef.current) / 1000)
        );
        const rawMime = recorder.mimeType || "audio/webm";
        const baseMime = rawMime.split(";")[0] || "audio/webm";
        const ext = baseMime.includes("mp4")
          ? "m4a"
          : baseMime.includes("ogg")
            ? "ogg"
            : "webm";
        const blob = new Blob(chunksRef.current, { type: baseMime });
        const file = new File([blob], `recording-${Date.now()}.${ext}`, {
          type: baseMime,
        });

        if (previewUrl) URL.revokeObjectURL(previewUrl);
        setPreviewUrl(URL.createObjectURL(blob));
        onRecordingReady(file, duration);
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);

      timerRef.current = setInterval(() => {
        setElapsedSeconds(Math.round((Date.now() - startTimeRef.current) / 1000));
      }, 500);
    } catch {
      alert("Izin mikrofon diperlukan untuk merekam suara langsung.");
    }
  }

  function stopRecording() {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
  }

  function resetRecording() {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setElapsedSeconds(0);
    onRecordingReady(null, null);
  }

  return (
    <div className="space-y-3 rounded-xl border border-[#2a3c35] bg-[#0f1715] p-4">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-sm font-medium text-[#f3eedd]">
          {isRecording && (
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-red-500" />
          )}
          {isRecording
            ? `Merekam... (${elapsedSeconds} detik)`
            : previewUrl
              ? "Hasil Rekaman Siap Dikirim"
              : "Siap Merekam Suara"}
        </span>

        {!isRecording ? (
          <div className="flex gap-2">
            {previewUrl && (
              <Button type="button" variant="outline" size="sm" onClick={resetRecording}>
                <RotateCcw className="h-3.5 w-3.5" />
                Ulangi
              </Button>
            )}
            <Button type="button" size="sm" onClick={startRecording}>
              <Mic className="h-3.5 w-3.5" />
              {previewUrl ? "Rekam Ulang" : "Mulai Rekam"}
            </Button>
          </div>
        ) : (
          <Button
            type="button"
            variant="destructive"
            size="sm"
            onClick={stopRecording}
          >
            <Square className="h-3.5 w-3.5" />
            Stop
          </Button>
        )}
      </div>

      {previewUrl && (
        <audio controls src={previewUrl} className="h-9 w-full" />
      )}
    </div>
  );
}
