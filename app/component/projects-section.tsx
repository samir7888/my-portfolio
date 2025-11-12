"use client";
import Image from "next/image";
import projects from "../data/project.json";
import { ProjectType } from "../types/project-type";
import Link from "next/link";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Github } from "lucide-react";

const ProjectSection = () => {
  const [projectsInView, setProjectsInView] = useState<ProjectType | null>(
    null
  );
  const divRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (divRef.current && !divRef.current.contains(e.target as Node)) {
        setProjectsInView(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-4">Proof of Works</h2>

      <div className="relative min-h-[400px]">
        {projectsInView && (
          <motion.div
            ref={divRef}
            layoutId={`card-${projectsInView.name}`}
            className="absolute max-w-sm mx-auto z-10 bg-white  inset-0 h-fit border-2 border-neutral-200 dark:border-neutral-800 rounded-2xl dark:bg-black"
          >
            <div className="flex flex-col p-4 h-fit justify-around">
              <motion.div layoutId={`image-${projectsInView.name}`}>
                <Image
                  className="object-cover w-full size-52 rounded-2xl"
                  width={600}
                  height={500}
                  src={projectsInView.thumbnail}
                  alt={projectsInView.name}
                />
              </motion.div>

              <motion.h1
                layoutId={`title-${projectsInView.name}`}
                className="text-2xl py-2 font-semibold"
              >
                {projectsInView.name}
              </motion.h1>

              <motion.div className="overflow-auto no-scrollbar pt-2 pb-8 h-24 mask-b-from-0.5">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {projectsInView.description}
                </motion.p>
              </motion.div>

              <motion.a layoutId={`link-${projectsInView.name}`} className="flex items-center">
                <Link
                  target="_blank"
                  className="px-2 py-1 w-fit"
                  href={projectsInView.url}
                >
                  <Button className="bg-neutral-800 dark:bg-neutral-200">
                    View
                  </Button>
                </Link>
                <Link
                  target="_blank"
                  className="px-2 py-1 w-fit"
                  href={projectsInView.githubLink}
                >
                  <Button className="bg-neutral-800 dark:bg-neutral-200">
                    <Github />
                  </Button>
                </Link>
              </motion.a>
            </div>
          </motion.div>
        )}

        <ul className="space-y-2">
          {projects.projects.map((project: ProjectType) => (
            <motion.div
              onClick={() => setProjectsInView(project)}
              layoutId={`card-${project.name}`}
              key={project.name}
              className="flex cursor-pointer items-center p-4 border-2 border-neutral-200 dark:border-neutral-800 rounded-2xl justify-between"
            >
              <motion.div layoutId={`image-${project.name}`}>
                <Image
                  width={100}
                  height={100}
                  className="rounded-full size-12 object-cover"
                  src={project.thumbnail}
                  alt={project.name}
                />
              </motion.div>

              <motion.h1 layoutId={`title-${project.name}`}>
                {project.name}
              </motion.h1>

              <motion.a layoutId={`link-${project.name}`}>
                <Link target="_blank" className="px-2 py-1" href={project.url}>
                  <Button>View</Button>
                </Link>
              </motion.a>
            </motion.div>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ProjectSection;
