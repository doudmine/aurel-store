import { Outlet, useNavigation } from "react-router";

export default function StorefrontLayout() {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";

  return (
    <>
      {isLoading ? (
        <div
          role="progressbar"
          aria-label="Loading page"
          className="h-0.5 w-full animate-pulse bg-accent"
        />
      ) : null}
      <Outlet />
    </>
  );
}
