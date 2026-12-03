import { Seo } from '../components/ui/Seo';
import { ButtonLink } from '../components/ui/Button';

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" />
      <section className="container-x py-28 text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="h-display mt-4">This page is off the map.</h1>
        <p className="lead mx-auto mt-5">The page you are looking for does not exist or has moved. Try one of these instead.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink to="/">Home</ButtonLink>
          <ButtonLink to="/collections" variant="secondary">All collections</ButtonLink>
          <ButtonLink to="/search" variant="secondary">Search</ButtonLink>
          <ButtonLink to="/contact" variant="secondary">Contact us</ButtonLink>
        </div>
      </section>
    </>
  );
}
