"use client";

import { Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ConfirmRemoveDialogProps {
  itemName: string;
  onConfirm: () => void;
}

/** Trash button that asks before removing a cart line. */
const ConfirmRemoveDialog = ({ itemName, onConfirm }: ConfirmRemoveDialogProps) => (
  <AlertDialog>
    <AlertDialogTrigger asChild>
      <button
        className="mt-5 text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 xs:mt-0"
        aria-label={`Remove ${itemName} from cart`}
      >
        <Trash2 className="size-5" />
      </button>
    </AlertDialogTrigger>
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>Remove this item?</AlertDialogTitle>
        <AlertDialogDescription>
          {itemName} will be removed from your cart. You can add it again from the product page.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel className="font-sans">Keep it</AlertDialogCancel>
        <AlertDialogAction onClick={onConfirm} className={cn(buttonVariants({ variant: "destructive" }), "font-sans")}>
          Remove
        </AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
);

export default ConfirmRemoveDialog;
