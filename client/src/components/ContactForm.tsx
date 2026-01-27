import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertMessageSchema, type InsertMessage } from "@shared/schema";
import { useSendMessage } from "@/hooks/use-portfolio";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Send } from "lucide-react";

export function ContactForm() {
  const { toast } = useToast();
  const { mutate, isPending } = useSendMessage();

  const form = useForm<InsertMessage>({
    resolver: zodResolver(insertMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: InsertMessage) => {
    mutate(data, {
      onSuccess: () => {
        toast({
          title: "Message sent",
          description: "Thank you for reaching out. I'll get back to you shortly.",
        });
        form.reset();
      },
      onError: (error) => {
        toast({
          title: "Error",
          description: error.message,
          variant: "destructive",
        });
      },
    });
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium tracking-wide text-muted-foreground uppercase">
            Name
          </label>
          <input
            {...form.register("name")}
            className="w-full bg-transparent border-b border-border py-3 px-1 text-lg outline-none focus:border-primary transition-colors rounded-none"
            placeholder="Jane Doe"
          />
          {form.formState.errors.name && (
            <p className="text-xs text-destructive mt-1">{form.formState.errors.name.message}</p>
          )}
        </div>
        
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium tracking-wide text-muted-foreground uppercase">
            Email
          </label>
          <input
            {...form.register("email")}
            type="email"
            className="w-full bg-transparent border-b border-border py-3 px-1 text-lg outline-none focus:border-primary transition-colors rounded-none"
            placeholder="jane@example.com"
          />
          {form.formState.errors.email && (
            <p className="text-xs text-destructive mt-1">{form.formState.errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2 pt-4">
        <label htmlFor="message" className="text-sm font-medium tracking-wide text-muted-foreground uppercase">
          Message
        </label>
        <textarea
          {...form.register("message")}
          rows={4}
          className="w-full bg-transparent border-b border-border py-3 px-1 text-lg outline-none focus:border-primary transition-colors rounded-none resize-none"
          placeholder="Tell me about your project..."
        />
        {form.formState.errors.message && (
          <p className="text-xs text-destructive mt-1">{form.formState.errors.message.message}</p>
        )}
      </div>

      <div className="pt-8">
        <button
          type="submit"
          disabled={isPending}
          className="group flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              Send Message
              <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
