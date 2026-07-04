import React from "react";

const CompOfEmbeddedLinux = () => {
  return (
    <main>
      <div className="mt-3 xd:mt-6 mb-4 xd:mb-[50px] text-size-title font-bold">
        Components of Embedded Linux
      </div>
      <section className="text-size-title2 space-y-6 xd:space-y-10">
        <div>
          Understanding Embedded Linux requires an in-depth knowledge of its
          various components and frameworks associated with it. Various
          Bootloaders like UBoot, Barebox and GRUB are used with Embedded Linux.
          Kernel programming involves understanding the core subsystems of the
          Linux Kernel and how they relate with each other. In the application
          space, a good knowledge of System Programming is required that enables
          efficient writing of User space code as part of the Linux application.
          All this knowledge combined help us to build stable and reliable Board
          Support Package(BSP) for various hardwares.
        </div>
      </section>
    </main>
  );
};

export default CompOfEmbeddedLinux;
