import { motion } from "motion/react";
import { BookOpen } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { sectionCardVariants } from "@/components/menu/menuMotion";
import type { TemptationPrayer } from "@/utils/funcs/prayers/temptationPrayers";

interface PrayerCardProps {
  prayer: TemptationPrayer;
}

export function PrayerCard({ prayer }: PrayerCardProps) {
  return (
    <motion.article variants={sectionCardVariants}>
      <Card className="border-border/70 bg-card/95 shadow-sm">
        <CardHeader className="gap-2 pb-3">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <BookOpen className="size-5" />
            </div>
            <div className="flex flex-col gap-1">
              <CardTitle className="text-lg sm:text-xl">
                {prayer.title}
              </CardTitle>
              <CardDescription>{prayer.subtitle}</CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="flex flex-col gap-3.5 text-sm leading-relaxed text-foreground/90 sm:text-base sm:leading-7">
          {prayer.paragraphs.map((paragraph, index) => (
            <p key={`${prayer.id}-paragraph-${index}`}>{paragraph}</p>
          ))}
        </CardContent>
      </Card>
    </motion.article>
  );
}
