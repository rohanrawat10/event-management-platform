
import { useState } from "react";
import { Plus, Trash2, ChevronUp, ChevronDown, Eye, Save } from "lucide-react";

type Section = {
  id: number;
  heading: string;
  content: string;
};

const LandingPageBuilder = () => {
  const [title, setTitle] = useState("Welcome to Our Event");
  const [description, setDescription] = useState(
    "Join us for an unforgettable experience."
  );

  const [sections, setSections] = useState<Section[]>([
    {
      id: 1,
      heading: "About the Event",
      content: "Discover exciting sessions, speakers and networking opportunities.",
    },
    {
      id: 2,
      heading: "Why Attend?",
      content: "Learn, connect and grow with industry professionals.",
    },
  ]);

  const addSection = () => {
    setSections((prev) => [
      ...prev,
      {
        id: Date.now(),
        heading: "New Section",
        content: "Write your content here...",
      },
    ]);
  };

  const updateSection = (
    id: number,
    field: "heading" | "content",
    value: string
  ) => {
    setSections((prev) =>
      prev.map((section) =>
        section.id === id ? { ...section, [field]: value } : section
      )
    );
  };

  const deleteSection = (id: number) => {
    setSections((prev) => prev.filter((section) => section.id !== id));
  };

  const moveSection = (index: number, direction: -1 | 1) => {
    setSections((prev) => {
      const updated = [...prev];
      const target = index + direction;

      if (target < 0 || target >= updated.length) return prev;

      [updated[index], updated[target]] = [
        updated[target],
        updated[index],
      ];

      return updated;
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Landing Page Builder
            </h1>
            <p className="text-sm text-gray-500">
              Customize your event landing page
            </p>
          </div>

          <button
            onClick={() => window.alert("Preview is shown on the right")}
            className="flex items-center gap-2 rounded-lg bg-gray-900 px-4 py-2 text-white"
          >
            <Eye size={16} /> Preview
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Editor */}
          <div className="space-y-5">
            <div className="rounded-xl border bg-white p-5">
              <h2 className="mb-4 text-lg font-semibold">Hero Section</h2>

              <label className="mb-2 block text-sm font-medium">Event Title</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mb-4 w-full rounded-lg border p-3"
              />

              <label className="mb-2 block text-sm font-medium">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="w-full rounded-lg border p-3"
              />
            </div>

            {sections.map((section, index) => (
              <div key={section.id} className="rounded-xl border bg-white p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="font-semibold">Section {index + 1}</h2>

                  <div className="flex items-center gap-2">
                    <button onClick={() => moveSection(index, -1)} disabled={index === 0}>
                      <ChevronUp size={18} />
                    </button>
                    <button
                      onClick={() => moveSection(index, 1)}
                      disabled={index === sections.length - 1}
                    >
                      <ChevronDown size={18} />
                    </button>
                    <button
                      onClick={() => deleteSection(section.id)}
                      className="text-red-500"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                <input
                  value={section.heading}
                  onChange={(e) =>
                    updateSection(section.id, "heading", e.target.value)
                  }
                  className="mb-3 w-full rounded-lg border p-3"
                  placeholder="Section heading"
                />

                <textarea
                  value={section.content}
                  onChange={(e) =>
                    updateSection(section.id, "content", e.target.value)
                  }
                  rows={3}
                  className="w-full rounded-lg border p-3"
                  placeholder="Section content"
                />
              </div>
            ))}

            <button
              onClick={addSection}
              className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-300 p-4 font-medium text-gray-600 hover:border-gray-500"
            >
              <Plus size={18} /> Add Section
            </button>
          </div>

          {/* Live Preview */}
          <div className="h-fit overflow-hidden rounded-xl border bg-white shadow-sm lg:sticky lg:top-6">
            <div className="bg-indigo-700 px-8 py-16 text-center text-white">
              <h1 className="mb-4 text-3xl font-bold">{title}</h1>
              <p className="text-indigo-100">{description}</p>
              <button className="mt-6 rounded-lg bg-white px-6 py-3 font-semibold text-indigo-700">
                Register Now
              </button>
            </div>

            <div className="space-y-8 p-8">
              {sections.map((section) => (
                <section key={section.id}>
                  <h2 className="mb-2 text-xl font-bold text-gray-900">
                    {section.heading}
                  </h2>
                  <p className="leading-7 text-gray-600">{section.content}</p>
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPageBuilder;
