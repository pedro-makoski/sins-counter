import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  sectionCardVariants,
  sectionContentVariants,
} from "@/components/menu/menuMotion";
import { setData } from "@/lib/store/saveObjectSlice";
import { useAppDispatch } from "@/lib/store/useAppDispatch";
import { useAppSelector } from "@/lib/store/useAppSelector";
import { syncSaveObjectRewards } from "@/utils/funcs/rewards/syncSaveObjectRewards";
import {
  filterSins,
  type SinDifficultyFilter,
} from "@/utils/funcs/sins/filterSins";
import { Sin } from "@/utils/objects/Sin";
import { DeleteSinAlertDialog } from "./DeleteSinAlertDialog";
import { PecadosEmptyState } from "./PecadosEmptyState";
import { SinFormDialog, type SinFormValues } from "./SinFormDialog";
import { SinListCard } from "./SinListCard";
import { SinSearchToolbar } from "./SinSearchToolbar";

export function PecadosSection() {
  const dispatch = useAppDispatch();
  const saveObject = useAppSelector((state) => state.saveObject.saveObject);
  const sins = saveObject.getSins();

  const [searchQuery, setSearchQuery] = useState("");
  const [difficultyFilter, setDifficultyFilter] =
    useState<SinDifficultyFilter>("all");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [sinToEdit, setSinToEdit] = useState<Sin | null>(null);
  const [sinToDelete, setSinToDelete] = useState<Sin | null>(null);

  const hardCount = useMemo(
    () => sins.filter((sin) => sin.getIsHardToResolve()).length,
    [sins],
  );
  const commonCount = sins.length - hardCount;

  const filteredSins = useMemo(
    () => filterSins(sins, searchQuery, difficultyFilter),
    [difficultyFilter, searchQuery, sins],
  );

  function openCreateDialog() {
    setSinToEdit(null);
    setIsFormOpen(true);
  }

  function openEditDialog(sin: Sin) {
    setSinToEdit(sin);
    setIsFormOpen(true);
  }

  function saveSin(values: SinFormValues) {
    if (sinToEdit) {
      const editingId = sinToEdit.getId();
      dispatch(
        setData((actual) => {
          const updatedSins = actual.getSins().map((item) => {
            if (item.getId() === editingId) {
              item.setName(values.name);
              item.setIsHardToResolve(values.isHardToResolve);
            }
            return item;
          });
          actual.setSins(updatedSins);
          syncSaveObjectRewards(actual);
        }),
      );
      return;
    }

    const newSin = new Sin(values.name, values.isHardToResolve, [], []);
    dispatch(
      setData((actual) => {
        actual.setSins([newSin, ...actual.getSins()]);
        syncSaveObjectRewards(actual);
      }),
    );
  }

  function deleteSin(sin: Sin) {
    const targetId = sin.getId();
    dispatch(
      setData((actual) => {
        const remainingSins = actual
          .getSins()
          .filter((item) => item.getId() !== targetId);
        actual.setSins(remainingSins);
        syncSaveObjectRewards(actual);
      }),
    );
  }

  function clearFilters() {
    setSearchQuery("");
    setDifficultyFilter("all");
  }

  return (
    <motion.section
      key="section-pecados"
      variants={sectionContentVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col gap-6"
    >
      <motion.div
        variants={sectionCardVariants}
        className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
      >
        <div className="flex flex-col gap-1.5">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Pecados
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            Cadastre, pesquise, edite e acompanhe cada pecado em sua própria
            página.
          </p>
        </div>

        <Button
          type="button"
          size="lg"
          onClick={openCreateDialog}
          className="w-full sm:w-auto"
        >
          <Plus className="size-4" />
          Novo pecado
        </Button>
      </motion.div>

      <motion.div variants={sectionCardVariants}>
        <SinSearchToolbar
          searchQuery={searchQuery}
          difficultyFilter={difficultyFilter}
          totalCount={sins.length}
          hardCount={hardCount}
          commonCount={commonCount}
          onSearchQueryChange={setSearchQuery}
          onDifficultyFilterChange={setDifficultyFilter}
        />
      </motion.div>

      <motion.div
        variants={sectionCardVariants}
        className="flex flex-col gap-3"
      >
        {filteredSins.length === 0 ? (
          <PecadosEmptyState
            hasSinsRegistered={sins.length > 0}
            onCreateSin={openCreateDialog}
            onClearFilters={clearFilters}
          />
        ) : (
          <AnimatePresence mode="popLayout">
            {filteredSins.map((sin) => (
              <SinListCard
                key={sin.getId()}
                sin={sin}
                onEdit={openEditDialog}
                onDelete={setSinToDelete}
              />
            ))}
          </AnimatePresence>
        )}
      </motion.div>

      <SinFormDialog
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        existingSins={sins}
        sinToEdit={sinToEdit}
        onSubmitSin={saveSin}
      />

      <DeleteSinAlertDialog
        sinToDelete={sinToDelete}
        onOpenChange={(isOpen) => {
          if (!isOpen) {
            setSinToDelete(null);
          }
        }}
        onConfirmDelete={deleteSin}
      />
    </motion.section>
  );
}
