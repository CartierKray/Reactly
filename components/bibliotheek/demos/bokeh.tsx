import { Bokeh } from "@/components/bibliotheek/bokeh";

export default function BokehDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <Bokeh className="grid h-[22rem] w-full max-w-2xl place-items-center rounded-3xl bg-[#0b0a14]">
        <div className="text-center">
          <p className="text-4xl font-semibold tracking-tight text-white md:text-5xl">Fijne feestdagen</p>
          <p className="mt-2 text-sm text-white/55">Van het hele team van Reactly.</p>
        </div>
      </Bokeh>
    </div>
  );
}
