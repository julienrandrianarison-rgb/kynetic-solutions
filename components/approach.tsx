const steps = [
  {
    title: "Diagnostiquer",
    text: "On repère les tâches qui vous coûtent le plus de temps et d’argent.",
    deliverable: "Feuille de route priorisée",
  },
  {
    title: "Prouver",
    text: "Un essai sur vos vraies données, avec la qualité et le coût mesurés.",
    deliverable: "Prototype mesuré",
  },
  {
    title: "Réaliser",
    text: "La solution est mise en service et documentée.",
    deliverable: "Solution en production",
  },
  {
    title: "Exploiter",
    text: "Nous surveillons les coûts et la qualité, vos équipes prennent la main.",
    deliverable: "Suivi & amélioration continue",
  },
]

export function Approach() {
  return (
    <section id="demarche" aria-labelledby="demarche-title" className="bg-card py-28">
      <div className="container-wide">
        <h2 id="demarche-title" className="max-w-4xl text-balance font-serif text-4xl leading-[1.05] sm:text-6xl">
          Un petit pas d’abord. La suite seulement si elle vaut la peine.
        </h2>
        <ol className="mt-16 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="flex flex-col border-t-4 border-primary pt-5">
              <h3 className="text-xl font-semibold">
                {index + 1}. {step.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{step.text}</p>
              <p className="mt-auto pt-6 text-sm font-semibold">Vous recevez : {step.deliverable}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
