import { CopyIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative rounded-md bg-muted p-4 font-mono text-sm overflow-x-auto border">
      <pre>{code}</pre>
      <Button
        variant="ghost"
        size="sm"
        className="absolute top-2 right-2 text-xs px-2 py-1"
        onClick={handleCopy}
      >
        <CopyIcon className="w-4 h-4 mr-1" />
        {copied ? "Copied!" : "Copy"}
      </Button>
    </div>
  );
}
