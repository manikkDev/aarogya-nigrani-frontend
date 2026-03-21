import { Button } from "@/components/ui/button";
import { AlertTriangle, FileQuestion, Loader2, RefreshCw } from "lucide-react";

interface PageStatusProps {
  type: "loading" | "error" | "empty";
  message?: string;
  onRetry?: () => void;
}

/**
 * Reusable loading / error / empty state component for data pages.
 * Prevents infinite spinner problem — always shows an actionable state.
 */
const PageStatus = ({ type, message, onRetry }: PageStatusProps) => {
  if (type === "loading") {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-4 text-muted-foreground">
        <div className="relative">
          <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
          <div className="absolute inset-0 rounded-2xl bg-primary/10 animate-pulse" />
        </div>
        <p className="text-sm font-medium text-foreground">{message || "Loading data…"}</p>
        <p className="text-xs text-muted-foreground">Please wait while we fetch the latest information</p>
      </div>
    );
  }

  if (type === "error") {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
        <div className="w-20 h-20 rounded-2xl bg-destructive/10 flex items-center justify-center relative">
          <AlertTriangle className="w-10 h-10 text-destructive" />
          <div className="absolute inset-0 rounded-2xl border-2 border-destructive/20" />
        </div>
        <div className="text-center max-w-md">
          <p className="text-lg font-semibold text-foreground">Unable to Load Data</p>
          <p className="text-sm text-muted-foreground mt-2">
            {message || "We couldn't retrieve the data from the server. This might be because the backend is not running or the database tables are not yet populated."}
          </p>
          <p className="text-xs text-muted-foreground mt-3 px-4">
            <strong>Tip:</strong> Make sure the backend server is running and Supabase tables are properly seeded.
          </p>
        </div>
        {onRetry && (
          <Button variant="default" size="sm" onClick={onRetry} className="gap-2 mt-2">
            <RefreshCw className="w-4 h-4" />
            Retry Connection
          </Button>
        )}
      </div>
    );
  }

  // empty
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
      <div className="w-20 h-20 rounded-2xl bg-muted/40 flex items-center justify-center relative">
        <FileQuestion className="w-10 h-10 text-muted-foreground" />
        <div className="absolute inset-0 rounded-2xl border-2 border-border/50" />
      </div>
      <div className="text-center max-w-md">
        <p className="text-lg font-semibold text-foreground">No Data Available</p>
        <p className="text-sm text-muted-foreground mt-2">
          {message || "There are currently no records to display. This could be because the database tables haven't been populated yet."}
        </p>
        <p className="text-xs text-muted-foreground mt-3 px-4">
          The system is ready to display data once it's available in the database.
        </p>
      </div>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry} className="gap-2 mt-2">
          <RefreshCw className="w-4 h-4" />
          Check Again
        </Button>
      )}
    </div>
  );
};

export default PageStatus;
