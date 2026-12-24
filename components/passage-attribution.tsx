import type { VersePassage } from "@/lib/verse-passage";
import { translations } from "@/lib/translations";

export function PassageAttribution({ passage }: { passage: VersePassage }) {
  return <p className="passage-credit">{translations.find(item => item.id === passage.translationId)?.fullName}.
    {passage.translationId === "kjv" ? " Public domain outside the UK; special UK rights apply." : " Public domain."}
    <a href="/licenses"> Sources and copyright notices</a>
  </p>;
}
