import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function NotFound() {
  return (
    <Container className="pt-44 pb-32">
      <SectionHeading
        as="h1"
        title="We couldn't verify this page"
        eyebrow="Error 404"
        intro="The page you are looking for doesn't exist or has moved."
      />
      <div className="mt-10">
        <ButtonLink href="/">Back to the home page</ButtonLink>
      </div>
    </Container>
  );
}
