"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function InfoCard() {
  return (
    <Card className="w-full max-w-md shadow-lg bg-card text-card-foreground" style={{ height: "497px" }}>
      <CardHeader>
        <CardTitle className="text-2xl font-headline text-left">About Blink Intervals</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <p>
          There’s no single “standard” blink interval universally enforced, but in practice many Bluetooth / IoT devices use blink rates in the ballpark of 500 ms on / 500 ms off (i.e. 1 Hz) or somewhat faster/slower variants.
        </p>
        <p className="font-bold">1 Hz = 1000 ms</p>
        <p className="font-semibold">Some data points:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            An HC-05 Bluetooth module’s LED blinks ~ every 2 s (i.e. 2 s on, 2 s off) in certain modes.
          </li>
          <li>
            Many consumer devices use ~1 Hz blinking during pairing / “discoverable” mode.
          </li>
          <li>
            Higher frequency blinking (e.g. a few blinks per second) is often used to signal “fast pairing” or “error / special state” modes.
          </li>
        </ul>
        <p>
          So for a cat feeder device’s pairing state, something like 500 ms on / 500 ms off (i.e. toggling every 0.5 s) is a reasonable, familiar choice from a user perspective.
        </p>
      </CardContent>
    </Card>
  );
}
