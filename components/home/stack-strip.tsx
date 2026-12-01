import { coreStack } from "@/lib/tech";
import { TechTile } from "../tech";

/** The tools I use every day, as a band of logos under the hero. */
export function StackStrip() {
  return (
    <section aria-labelledby="stack-title" className="border-t">
      <div className="shell py-10">
        <h2 id="stack-title" className="eyebrow text-center">
          The stack I ship with
        </h2>
        <ul className="mt-4 grid grid-cols-4 sm:grid-cols-5 lg:grid-cols-10">
          {coreStack.map((name) => (
            <TechTile key={name} name={name} />
          ))}
        </ul>
      </div>
    </section>
  );
}
