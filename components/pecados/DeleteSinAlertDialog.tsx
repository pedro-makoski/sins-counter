import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import type { Sin } from "@/utils/objects/Sin";

interface DeleteSinAlertDialogProps {
  sinToDelete: Sin | null;
  onOpenChange: (open: boolean) => void;
  onConfirmDelete: (sin: Sin) => void;
}

export function DeleteSinAlertDialog({
  sinToDelete,
  onOpenChange,
  onConfirmDelete,
}: DeleteSinAlertDialogProps) {
  function confirmDeletion() {
    if (!sinToDelete) {
      return;
    }

    onConfirmDelete(sinToDelete);
    onOpenChange(false);
  }

  return (
    <AlertDialog open={sinToDelete !== null} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Excluir pecado?</AlertDialogTitle>
          <AlertDialogDescription>
            Tem certeza que deseja excluir{" "}
            <span className="font-medium text-foreground">
              {sinToDelete?.getName()}
            </span>
            ? Esta ação remove o pecado da sua lista e não pode ser desfeita.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancelar</AlertDialogCancel>
          <AlertDialogAction onClick={confirmDeletion}>
            Excluir pecado
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
