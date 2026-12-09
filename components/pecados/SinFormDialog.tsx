import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Sin } from "@/utils/objects/Sin";
import { SinFormContent, type SinFormValues } from "./SinFormContent";

export type { SinFormValues };

interface SinFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  existingSins: Sin[];
  sinToEdit: Sin | null;
  onSubmitSin: (values: SinFormValues) => void;
}

export function SinFormDialog({
  open,
  onOpenChange,
  existingSins,
  sinToEdit,
  onSubmitSin,
}: SinFormDialogProps) {
  const isEditing = sinToEdit !== null;
  const formKey = sinToEdit ? `edit-${sinToEdit.getId()}` : "create";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Editar pecado" : "Cadastrar novo pecado"}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Atualize o nome ou o nível de dificuldade deste pecado."
              : "Crie um novo pecado manualmente ou escolha uma das sugestões mais conhecidas abaixo."}
          </DialogDescription>
        </DialogHeader>

        {open ? (
          <SinFormContent
            key={formKey}
            existingSins={existingSins}
            sinToEdit={sinToEdit}
            onSubmitSin={onSubmitSin}
            onClose={() => onOpenChange(false)}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
