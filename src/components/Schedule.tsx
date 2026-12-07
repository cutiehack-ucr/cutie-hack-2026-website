import ScheduleUI from "./schedule/ScheduleUI";
import { GoogleEvent } from "../types/schedule";
import { api } from "../utils/api";
import Image from "next/image"

const SectionTitle = ({ children }: { children: string }) => (
  <h2
    className="mb-10 flex items-center justify-center gap-6 leading-none"
    style={{ filter: "drop-shadow(0px 8px 4px rgba(0, 0, 0, 0.25))" }}
  >
    <Image
      src="/diamond.svg"
      alt=""
      width={43}
      height={48}
      className="block h-9 w-auto"
      aria-hidden
    />
    <span className="bg-linear-to-b from-white-100 to-orange-500 bg-clip-text text-center font-fraunces text-[22px] font-semibold tracking-normal text-transparent">
      {children}
    </span>
    <Image
      src="/diamond.svg"
      alt=""
      width={43}
      height={48}
      className="block h-9 w-auto"
      aria-hidden
    />
  </h2>
);


const Schedule = async () => {

    const { items } = (await api({
        url: `https://www.googleapis.com/calendar/v3/calendars/${process.env.NEXT_PUBLIC_GOOGLE_CALENDAR}/events?key=${process.env.GOOGLE_CALENDAR_API_KEY}&singleEvents=true&orderBy=startTime`,
        method: "GET",
      })) as {items? : GoogleEvent[]};
    
    return (
        <section id="schedule" className="relative z-0 text-black mt-6">
            <SectionTitle>Schedule</SectionTitle>

      <ScheduleUI eventList={items ?? []} />

      <div
        aria-hidden
        className="pointer-events-none absolute -z-3 top-1/4 aspect-[960/25329] w-full lg:top-1/3 lg:aspect-[2880/16404]"
      >
        <div className="absolute inset-x-0 top-0 bottom-0 z-1 mt-[15%] bg-linear-to-b from-[#7B9854] via-[#6B8953] to-green-900 lg:mt-[17%]" />
        <Image
          src="/greenbg/mobileTopBushes.svg"
          alt=""
          width={320}
          height={77}
          className="absolute top-0 z-0 h-auto w-full lg:hidden"
        />
        <Image
          src="/greenbg/desktopTopBushes.svg"
          alt=""
          width={1440}
          height={387}
          className="absolute top-0 z-0 hidden h-auto w-full lg:block"
        />
        {["9.4%", "16%", "22.7%", "29.4%", "36%", "42.6%", "49.3%"].map(
          (top) => (
            <Image
              key={`mobile-left-${top}`}
              src="/greenbg/mobileLeft.svg"
              alt=""
              width={111}
              height={138}
              className="absolute left-0 z-2 h-auto w-[34.7%] lg:hidden"
              style={{ top }}
            />
          ),
        )}
        {["13.5%", "20.2%", "26.8%", "33.5%", "40.1%", "46.8%"].map((top) => (
          <Image
            key={`mobile-right-${top}`}
            src="/greenbg/mobileRight.svg"
            alt=""
            width={112}
            height={138}
            className="absolute right-0 z-2 h-auto w-[35%] lg:hidden"
            style={{ top }}
          />
        ))}
        {["8.3%", "22.4%", "36.2%"].map((top) => (
          <Image
            key={`desktop-left-${top}`}
            src="/greenbg/desktopLeft.svg"
            alt=""
            width={388}
            height={345}
            className="absolute left-0 z-2 hidden h-auto w-[26.9%] lg:block"
            style={{ top }}
          />
        ))}
        {["13.4%", "27.5%", "41.3%"].map((top) => (
          <Image
            key={`desktop-right-${top}`}
            src="/greenbg/desktopRight.svg"
            alt=""
            width={437}
            height={345}
            className="absolute right-0 z-2 hidden h-auto w-[30.3%] lg:block"
            style={{ top }}
          />
        ))}
      </div>
    </section>
  );
};

export default Schedule;
