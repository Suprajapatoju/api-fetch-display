import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorStateProps {
  error: string;
  onRetry: () => void;
}

export function ErrorState({ error, onRetry }: ErrorStateProps) {
  return (
    <div className="text-center py-12" data-testid="error-state">
      <div className="bg-red-50 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
        <AlertTriangle className="text-red-500 h-6 w-6" />
      </div>
      <h3 className="text-lg font-semibold text-slate-900 mb-2">
        Oops! Something went wrong
      </h3>
      <p 
        className="text-slate-600 mb-6 max-w-md mx-auto"
        data-testid="error-message"
      >
        {error}
      </p>
      <Button 
        onClick={onRetry}
        className="bg-primary hover:bg-indigo-600 text-white font-medium"
        data-testid="button-retry"
      >
        <RotateCcw className="w-4 h-4 mr-2" />
        Try Again
      </Button>
    </div>
  );
}
