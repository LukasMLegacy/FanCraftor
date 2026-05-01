import { TERMS_BODY_HTML } from "@/lib/terms-html";

export function TermsBody() {
  return (
    <div
      className="w-full flex flex-col max-w-[56rem] mx-auto"
      dangerouslySetInnerHTML={{ __html: TERMS_BODY_HTML }}
    />
  );
}
