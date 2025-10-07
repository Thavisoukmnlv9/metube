import * as React from "react"
import { EmojiPicker, EmojiPickerContent, EmojiPickerFooter, EmojiPickerSearch, Popover, PopoverContent, PopoverTrigger, Button } from "../../index"
import { SmileIcon } from "lucide-react"
import { FormControl } from "./react-hook-form";
import { cn } from "../../lib/utils";
import { motion, AnimatePresence } from "motion/react"

interface EmojiPickerComboboxProps {
    value?: string
    onChange?: (value: string) => void
    placeholder?: string
    className?: string
}

export function EmojiPickerCombobox({
    value,
    onChange,
    placeholder = "Select emoji",
    className,
}: EmojiPickerComboboxProps) {
    const [open, setOpen] = React.useState(false)

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <FormControl>
                    <Button
                        role="emoji"
                        variant="outline"
                        aria-expanded={open}
                        className={cn(
                            "w-full justify-between h-10 px-4 transition-all",
                            "border-input bg-background hover:bg-accent hover:text-accent-foreground",
                            "data-[state=open]:border-primary/50 data-[state=open]:ring-1 data-[state=open]:ring-primary/50",
                            "group relative overflow-hidden",
                            className,
                        )}
                    >
                        <div className="flex items-center gap-2">
                            {value ? (
                                <span className="text-lg">{value}</span>
                            ) : (
                                <span className="text-muted-foreground">{placeholder}</span>
                            )}
                        </div>

                        <motion.div
                            initial={{ rotate: 0 }}
                            animate={{ rotate: open ? [0, 15, 0] : 0 }}
                            transition={{ duration: 0.4, ease: "easeInOut" }}
                            className="relative"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                            <SmileIcon className="relative h-5 w-5 text-amber-500 group-hover:text-amber-600 transition-colors" />
                        </motion.div>
                    </Button>
                </FormControl>
            </PopoverTrigger>

            <AnimatePresence>
                {open && (
                    <PopoverContent
                        className="w-fit p-0 border border-border/50 shadow-lg backdrop-blur-sm bg-popover/95"
                        sideOffset={5}
                        asChild
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 5 }}
                            transition={{ duration: 0.2 }}
                            className="h-96 rounded-lg overflow-hidden"
                        >
                            <EmojiPicker
                                onEmojiSelect={(emoji: { emoji: string }) => {
                                    onChange?.(emoji.emoji)
                                    setOpen(false)
                                }}
                            >
                                <EmojiPickerSearch className="border-b border-border/50" />
                                <EmojiPickerContent />
                                <EmojiPickerFooter className="border-t border-border/50" />
                            </EmojiPicker>
                        </motion.div>
                    </PopoverContent>
                )}
            </AnimatePresence>
        </Popover>
    )
}

EmojiPickerCombobox.displayName = "EmojiPickerCombobox"
