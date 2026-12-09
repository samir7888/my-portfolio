import Image from "next/image";
import Link from "next/link";
import { IconBrandGithub, IconMail } from "@tabler/icons-react";

const IntroSection = () => {
  return (
    <header className="flex flex-col-reverse gap-6 md:flex-row md:items-center md:justify-between py-12 md:py-16">
      <div className="max-w-xl">
        <p className="text-sm font-medium uppercase tracking-widest text-neutral-500">
          Full Stack Developer
        </p>
        <h1 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tighter">
          Hi, I&apos;m Sameer Basnet
        </h1>
        <p className="mt-3 text-neutral-500">
          I build and ship production web applications end to end: Next.js and
          React on the front end, Node.js APIs with PostgreSQL and Redis on the
          back end.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="mailto:basnetsameer78@gmail.com"
            className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-sm font-medium text-white dark:bg-white dark:text-black"
          >
            <IconMail size={16} /> Contact me
          </Link>
          <Link
            href="https://github.com/samir7888"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-4 py-2 text-sm font-medium dark:border-neutral-700"
          >
            <IconBrandGithub size={16} /> GitHub
          </Link>
        </div>
      </div>
      <div>
        <Image
          className="object-cover rounded-full"
          width={160}
          height={160}
          src={"https://amritwt.me/me.png"}
          alt="Sameer Basnet"
          priority
        />
      </div>
    </header>
  );
};

export default IntroSection;
