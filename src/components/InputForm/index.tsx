import { useId } from "react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { IMaskInput } from "react-imask";

type InputFormProps = {
  labelText?: string;
  icon?: React.ReactNode;
  error?: string;
  value?: string;
  mask?: string;
} & React.ComponentProps<"input">;

export function InputForm({
  labelText,
  error,
  value,
  mask,
  onChange,
  ...props
}: InputFormProps) {
  const id = useId();

  const handleAccept = (val: string) => {
    if (onChange) {
      onChange({
        target: { value: val },
      } as React.ChangeEvent<HTMLInputElement>);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      {labelText && <Label htmlFor={id}>{labelText}</Label>}
      {mask ? (
        <IMaskInput
          id={id}
          mask={mask}
          value={value ?? ""}
          onAccept={handleAccept}
          {...(props as Record<string, unknown>)}
          className={`flex h-9 w-full rounded-md border bg-input-background px-3 py-1 text-sm transition-colors outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] ${
            error ? "border-red-500 focus-visible:ring-red-500/30" : "border-border"
          }`}
        />
      ) : (
        <Input id={id} value={value} onChange={onChange} {...props} />
      )}

      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}
