import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function QuestionCard({ question, value, onChange }) {
  return (
    <Card className="bg-white shadow-lg border-0">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-100 rounded-full text-indigo-600">
            {question.icon}
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">{question.title}</h2>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <p className="text-gray-600 leading-relaxed">{question.prompt}</p>
          <div className="space-y-2">
            <Label htmlFor={question.id} className="text-sm font-medium text-gray-700">
              Your Answer
            </Label>
            <Textarea
              id={question.id}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder={question.placeholder}
              className="min-h-[120px] resize-none"
            />
          </div>
          <div className="text-xs text-gray-500">
            The more detail you provide, the better your recommendations will be.
          </div>
        </div>
      </CardContent>
    </Card>
  );
}