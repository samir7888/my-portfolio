"use client";
import Image from "next/image";
import projects from "../data/project.json";
import { ProjectType } from "../types/project-type";
import Link from "next/link";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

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

      <div>
        {projectsInView && (
          <motion.div
            ref={divRef}
            layoutId={`card-${projectsInView.name}`}
            className="absolute max-w-sm top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-white  inset-0 h-fit border-2 border-neutral-200 dark:border-neutral-800 rounded-2xl dark:bg-black"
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


              <div className="flex gap-2 mt-2 flex-wrap">
                {
                  projectsInView.technology.map((tech: string) => (
                    <span key={tech} className="px-2 capitalize py-1 bg-neutral-200 dark:bg-neutral-800 rounded-full">
                      {tech}
                    </span>
                  ))
                }
              </div>

              <motion.h1
                layoutId={`title-${projectsInView.name}`}
                className="text-2xl py-2 font-semibold"
              >
                {projectsInView.name}
              </motion.h1>

              <motion.div className="overflow-auto no-scrollbar pt-2 pb-8 h-36 mask-b-from-0.5">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {projectsInView.description}
                </motion.p>
              </motion.div>


              <motion.div layoutId={`link-${projectsInView.name}`} className="flex gap-2 items-center">
                <Button asChild>
                  <Link target="_blank" className="px-2 py-1" href={projectsInView.url}>

                    Live Demo
                    <span>
                      <ExternalLink />
                    </span>

                  </Link>
                </Button>
                <Button asChild>
                  <Link target="_blank" className="px-2 py-1" href={projectsInView.githubLink}>

                    <Github />

                  </Link>
                </Button>
              </motion.div>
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

              <motion.div layoutId={`link-${project.name}`}>
                <Button asChild>
                  <Link target="_blank" className="px-2 py-1" href={project.url}>

                    Live Demo
                    <span>
                      <ExternalLink />
                    </span>

                  </Link>
                </Button>
              </motion.div>
            </motion.div>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ProjectSection;
