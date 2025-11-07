"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

const IntroSection = () => {
  const [years, setYears] = useState<string>("");

  useEffect(() => {
    const calcualteYears = () => {
      const startDate = new Date("2002-12-24");
      const currentDate = new Date();
      const diffInMs = currentDate.getTime() - startDate.getTime();
      const diffInYears = diffInMs / (1000 * 60 * 60 * 24 * 365.25);
      setYears(diffInYears.toFixed(10));
    };

    const interval = setInterval(calcualteYears, 10); // updates every 10 ms
    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  return (
    <div className="flex items-center h-60 justify-between">
      <div>
        <span className="font-normal text-3xl tracking-tighter">hi, <span className="font-semibold">Sameer </span>here</span>
        <p>been here for {years} years</p>
      </div>
      <div>
        <Image
          className="object-cover rounded-full"
          width={200}
          height={200}
          src={"https://amritwt.me/me.png"}
          alt="img"
        />
      </div>
    </div>
  );
};

export default IntroSection;
