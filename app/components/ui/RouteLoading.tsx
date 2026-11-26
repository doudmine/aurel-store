import { Container } from "~/components/ui/Container";
import { Skeleton } from "~/components/ui/Skeleton";

export function RouteLoading() {
  return (
    <Container className="py-20" aria-busy="true">
      <Skeleton className="h-3 w-24" />
      <Skeleton className="mt-8 h-16 w-2/3" />
      <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="flex flex-col gap-4">
            <Skeleton className="aspect-[3/4] w-full" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        ))}
      </div>
    </Container>
  );
}
