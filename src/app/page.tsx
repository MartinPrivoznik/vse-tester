"use client";

import { AddTestModalButton } from "../components/tester/AddTestModalButton";
import TestsList from "../components/tester/TestsList";
import useTests from "../hooks/useTests";

import { subtitle, title } from "@/src/components/primitives";

export default function Home() {
  const { tests, uploadTest, refreshTests, deleteTest } = useTests();

  // Tests are loaded from localStorage on the client; render nothing until then
  // to avoid flashing the intro for users who already have tests.
  if (tests === undefined) {
    return (
      <main className="container mx-auto max-w-7xl pt-16 px-6 flex-grow" />
    );
  }

  if (tests && tests.length > 0) {
    return (
      <main className="container mx-auto max-w-7xl pt-16 px-6 flex-grow">
        <section className="flex flex-col items-center gap-4 px-10">
          <div className="flex flex-col gap-4 max-w-xl text-center justify-center">
            <span className={title()}>Nahrané testy</span>
            <AddTestModalButton
              text="přidat test"
              uploadTest={uploadTest}
              variant="ghost"
              onFinish={refreshTests}
            />
          </div>
          <TestsList deleteTest={deleteTest} tests={tests} />
        </section>
      </main>
    );
  }

  return (
    <main className="container mx-auto max-w-7xl pt-16 px-6 flex-grow">
      <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
        <div className="inline-block max-w-xl text-center justify-center">
          <h1 className={title({ color: "violet" })}>VŠE&nbsp;</h1>
          <h1 className={title()}>Tester V2.0</h1>
          <p className={subtitle()}>
            Webová adaptace aplikace kompatibilní s .txt soubory pro appku VŠE
            tester
          </p>
        </div>
        <div className="mt-8">
          <span>
            Začněte&nbsp;&nbsp;
            <AddTestModalButton
              text="přidáním testu"
              uploadTest={uploadTest}
              variant="ghost"
              onFinish={refreshTests}
            />
          </span>
        </div>
      </section>
    </main>
  );
}
