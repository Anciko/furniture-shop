import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Field, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2, Send } from "lucide-react";

const emailSchema = z.object({
  email: z.email(),
});

export default function NewsLetterForm() {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof emailSchema>>({
    resolver: zodResolver(emailSchema),
    defaultValues: {
      email: "",
    },
  });

  function onSubmit(data: z.infer<typeof emailSchema>) {
    console.log(data);
    setIsLoading(true);
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <Field className="max-w-sm">
        <div className="flex items-center gap-2 rounded-lg border p-1.5 focus-within:ring-2 focus-within:ring-ring">
          <Input
            id="newsletter-email"
            type="email"
            autoComplete="email"
            placeholder="Enter your email address"
            aria-invalid={Boolean(form.formState.errors.email)}
            className="h-10 border-0 bg-transparent shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
            {...form.register("email")}
          />

          <Button
            type="submit"
            disabled={isLoading}
            className="h-10 shrink-0 rounded-md bg-black px-5 text-white hover:bg-neutral-800"
          >
            {isLoading ? (
              <Loader2 className="size-4 animate-spin " />
            ) : (
              <>
                {/*Subscribe*/}
                <Send className="size-4" />
              </>
            )}
          </Button>
        </div>

        <FieldError errors={[form.formState.errors.email]} />
      </Field>
    </form>
  );
}