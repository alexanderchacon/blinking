"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Play, Pause, Plus, Minus } from "lucide-react";

// Constants
const MIN_INTERVAL = 50;
const MAX_INTERVAL = 5000;
const DEFAULT_INTERVAL = 500;
const DEFAULT_COLOR = "#D99312";
const DEFAULT_PAUSED = false;

// Local storage keys
const INTERVAL_KEY = "chromaBlinkInterval";
const COLOR_KEY = "chromaBlinkColor";
const PAUSED_KEY = "chromaBlinkPaused";

// Regex to validate hex color
const HEX_COLOR_REGEX = /^#[0-9a-fA-F]{6}$/;

export function ChromaBlink() {
  const [intervalMs, setIntervalMs] = useState(DEFAULT_INTERVAL);
  const [color, setColor] = useState(DEFAULT_COLOR);
  const [isPaused, setIsPaused] = useState(DEFAULT_PAUSED);
  const [isVisible, setIsVisible] = useState(true);

  // Load state from localStorage on initial render
  useEffect(() => {
    try {
      const storedInterval = localStorage.getItem(INTERVAL_KEY);
      if (storedInterval) {
        const parsedInterval = parseInt(storedInterval, 10);
        if (!isNaN(parsedInterval)) {
          setIntervalMs(Math.max(MIN_INTERVAL, Math.min(MAX_INTERVAL, parsedInterval)));
        }
      }

      const storedColor = localStorage.getItem(COLOR_KEY);
      if (storedColor && HEX_COLOR_REGEX.test(storedColor)) {
        setColor(storedColor);
      }

      const storedPaused = localStorage.getItem(PAUSED_KEY);
      if (storedPaused) {
        setIsPaused(JSON.parse(storedPaused));
      }
    } catch (error) {
      console.error("Failed to load state from localStorage", error);
    }
  }, []);

  // Persist state to localStorage when it changes
  useEffect(() => {
    try {
      localStorage.setItem(INTERVAL_KEY, String(intervalMs));
    } catch (error) {
      console.error("Failed to save interval to localStorage", error);
    }
  }, [intervalMs]);

  useEffect(() => {
    try {
      if (HEX_COLOR_REGEX.test(color)) {
        localStorage.setItem(COLOR_KEY, color);
      }
    } catch (error) {
      console.error("Failed to save color to localStorage", error);
    }
  }, [color]);

  useEffect(() => {
    try {
      localStorage.setItem(PAUSED_KEY, JSON.stringify(isPaused));
    } catch (error) {
      console.error("Failed to save paused state to localStorage", error);
    }
  }, [isPaused]);


  // Blinking effect logic
  useEffect(() => {
    if (isPaused) {
      setIsVisible(true); // Always show when paused
      return;
    }

    const timerId = setInterval(() => {
      setIsVisible((prev) => !prev);
    }, intervalMs);

    return () => clearInterval(timerId);
  }, [intervalMs, isPaused]);

  const updateInterval = (newInterval: number) => {
    const clampedValue = Math.max(MIN_INTERVAL, Math.min(MAX_INTERVAL, newInterval));
    setIntervalMs(clampedValue);
  }

  const handleIntervalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.valueAsNumber;
    if (isNaN(value)) {
      setIntervalMs(DEFAULT_INTERVAL);
      return;
    }
    updateInterval(value);
  };
  
  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newColor = e.target.value;
    setColor(newColor);
  };
  
  const handleColorTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newColor = e.target.value;
    setColor(newColor);
  };

  const togglePause = () => {
    setIsPaused((prev) => !prev);
  };


  return (
    <Card className="w-full max-w-md shadow-lg bg-card text-card-foreground">
      <CardHeader>
        <CardTitle className="text-center text-3xl font-headline">LED Blinking</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-8">
        <div 
          className="w-32 h-32 rounded-full transition-opacity"
          style={{ 
            backgroundColor: HEX_COLOR_REGEX.test(color) ? color : DEFAULT_COLOR,
            opacity: isVisible ? 1 : 0,
          }}
          aria-live="polite"
        />
        
        <div className="w-full space-y-6">
          <div className="grid w-full items-center gap-2">
            <Label htmlFor="interval-input" className="font-semibold">Blink Interval (ms)</Label>
            <div className="flex items-center gap-2">
              <Button size="icon" className="h-10 w-10 bg-accent text-accent-foreground hover:bg-accent/90" onClick={() => updateInterval(intervalMs - 50)}>
                <Minus className="h-4 w-4" />
              </Button>
              <Input 
                id="interval-input"
                type="number"
                min={MIN_INTERVAL}
                max={MAX_INTERVAL}
                step={50}
                value={intervalMs}
                onChange={handleIntervalChange}
                className="text-center font-bold [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              <Button size="icon" className="h-10 w-10 bg-accent text-accent-foreground hover:bg-accent/90" onClick={() => updateInterval(intervalMs + 50)}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="grid w-full items-center gap-2">
            <Label htmlFor="color-picker" className="font-semibold">Color</Label>
            <div className="flex items-center gap-2">
              <Input 
                id="color-picker"
                type="color"
                value={color}
                onChange={handleColorChange}
                className="h-12 w-16 cursor-pointer p-1"
              />
               <Input
                id="color-text-input"
                type="text"
                value={color}
                onChange={handleColorTextChange}
                className="text-center"
                placeholder="#D99312"
              />
            </div>
          </div>
        </div>

        <Button onClick={togglePause} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
          {isPaused ? <Play className="mr-2 h-4 w-4" /> : <Pause className="mr-2 h-4 w-4" />}
          {isPaused ? 'Resume' : 'Pause'}
        </Button>
      </CardContent>
    </Card>
  );
}
