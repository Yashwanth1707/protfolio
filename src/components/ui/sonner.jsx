import { Toaster as Sonner } from 'sonner'

/**
 * Calm dark-mode toast container synced with our obsidian-slate + sky tokens (zero red).
 */
const Toaster = (props) => (
  <Sonner
    theme="dark"
    position="bottom-center"
    toastOptions={{
      classNames: {
        toast:
          'rounded-xl border border-white/10 bg-[#101520]/95 text-[#F1F5F9] shadow-2xl shadow-black/60 backdrop-blur-md font-sans text-sm',
        description: 'text-[#94A3B8] text-xs',
        actionButton: 'bg-[#0284C7] text-white font-medium',
        cancelButton: 'bg-[#1B222E] text-[#CBD5E1]',
        success: 'border-sky-400/30',
        info: 'border-white/15',
      },
    }}
    {...props}
  />
)

export { Toaster }
