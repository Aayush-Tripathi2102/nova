import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Plus, Smile } from "lucide-react";

interface AddMoodModalProps {
  trigger?: React.ReactNode;
  onAddMood?: (mood: any) => void;
}

const AddMoodModal = ({ trigger, onAddMood }: AddMoodModalProps) => {
  const [open, setOpen] = useState(false);
  const [mood, setMood] = useState([3]);
  const [energy, setEnergy] = useState([3]);
  const [notes, setNotes] = useState("");

  const moodEmojis = ["😢", "😟", "😐", "🙂", "😊"];
  const moodLabels = ["Terrible", "Bad", "Okay", "Good", "Great"];
  const energyLabels = ["Very Low", "Low", "Average", "High", "Very High"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const moodData = {
      mood: mood[0],
      energy: energy[0],
      notes,
      date: new Date().toISOString().split("T")[0],
    };
    onAddMood?.(moodData);
    setOpen(false);
    // Reset form
    setMood([3]);
    setEnergy([3]);
    setNotes("");
  };

  const defaultTrigger = (
    <Button>
      <Plus className="w-4 h-4 mr-2" />
      Log Mood
    </Button>
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger || defaultTrigger}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Smile className="w-5 h-5" />
            Log Your Mood
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div className="text-center">
              <Label className="text-base font-medium">
                How are you feeling?
              </Label>
              <div className="mt-2 text-4xl">{moodEmojis[mood[0] - 1]}</div>
              <div className="mt-2">
                <Slider
                  value={mood}
                  onValueChange={setMood}
                  max={5}
                  min={1}
                  step={1}
                  className="w-full"
                />
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {moodLabels[mood[0] - 1]} ({mood[0]}/5)
              </div>
            </div>

            <div className="text-center">
              <Label className="text-base font-medium">Energy Level</Label>
              <div className="mt-2">
                <Slider
                  value={energy}
                  onValueChange={setEnergy}
                  max={5}
                  min={1}
                  step={1}
                  className="w-full"
                />
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {energyLabels[energy[0] - 1]} ({energy[0]}/5)
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes (Optional)</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="What's on your mind? Any thoughts about your day..."
              rows={3}
            />
          </div>

          <div className="flex gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Save Mood
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddMoodModal;
