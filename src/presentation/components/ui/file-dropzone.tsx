import { FileTextIcon, UploadCloudIcon, XIcon } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { useRef, useState, type DragEvent } from "react"

import { formatFileSize, type UploadedFileItem } from "@/domain/files"
import { Button } from "@/presentation/components/ui/button"
import { ActionTooltip } from "@/presentation/components/ui/tooltip"
import { panelEase } from "@/presentation/lib/motion"
import { cn } from "@/presentation/lib/utils"

type FileDropzoneProps = {
  files: readonly UploadedFileItem[]
  onAddFiles: (items: UploadedFileItem[]) => void
  onRemoveFile: (id: string) => void
  accept?: string
}

export function FileDropzone({ files, onAddFiles, onRemoveFile, accept }: FileDropzoneProps) {
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const ingest = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return
    const items: UploadedFileItem[] = Array.from(fileList).map((file, index) => ({
      id: `${file.name}-${file.size}-${Date.now()}-${index}`,
      name: file.name,
      size: file.size,
    }))
    onAddFiles(items)
  }

  const handleDrop = (event: DragEvent<HTMLButtonElement>) => {
    event.preventDefault()
    setDragging(false)
    ingest(event.dataTransfer.files)
  }

  return (
    <div className="flex flex-col gap-3">
      <input
        ref={inputRef}
        type="file"
        multiple
        accept={accept}
        tabIndex={-1}
        aria-hidden
        className="sr-only"
        onChange={(event) => {
          ingest(event.target.files)
          event.target.value = ""
        }}
      />

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(event) => {
          event.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "flex min-h-24 w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed px-4 py-5 text-center transition-colors duration-200 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
          dragging
            ? "border-primary bg-secondary"
            : "border-border bg-secondary/35 hover:bg-secondary/65",
        )}
      >
        <UploadCloudIcon className="size-5 text-muted-foreground" />
        <span className="text-sm font-medium text-foreground">
          파일을 끌어놓거나 눌러서 첨부
        </span>
        <span className="text-[13px] text-muted-foreground">PEM, CRT, JSON 형식 지원</span>
      </button>

      <AnimatePresence initial={false}>
        {files.length > 0 && (
          <div className="flex flex-col gap-2">
            {files.map((file) => (
              <motion.div
                key={file.id}
                layout
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={panelEase}
                className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-3.5 py-2"
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <FileTextIcon className="size-4 shrink-0 text-muted-foreground" />
                  <span className="truncate text-sm font-medium text-foreground">{file.name}</span>
                  <span className="metric-figure shrink-0 text-[13px] text-muted-foreground">
                    {formatFileSize(file.size)}
                  </span>
                </span>
                <ActionTooltip content="첨부 제거">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`${file.name} 제거`}
                    onClick={() => onRemoveFile(file.id)}
                  >
                    <XIcon />
                  </Button>
                </ActionTooltip>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
