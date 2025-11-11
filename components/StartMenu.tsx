
import React, { useState } from 'react';
import { GameSettings } from '../types';
import { SUBJECTS, GRADES, DIFFICULTIES, THEMES, MUSIC_STYLES } from '../constants';

interface StartMenuProps {
  onStart: (settings: GameSettings) => void;
}

const StartMenu: React.FC<StartMenuProps> = ({ onStart }) => {
  const [settings, setSettings] = useState<Partial<GameSettings>>({});

  const handleSelect = (key: keyof GameSettings, value: string) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const isFormComplete = () => {
    return settings.subject && settings.grade && settings.difficulty && settings.theme && settings.music;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormComplete()) {
      onStart(settings as GameSettings);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 bg-opacity-80 p-4">
      <div className="w-full max-w-2xl bg-gray-800/80 backdrop-blur-sm shadow-2xl rounded-2xl p-8 space-y-8 border border-gray-700">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Blockbuster Challenge</h1>
          <p className="mt-2 text-lg text-gray-300">Learn & Play (No Clues Mode)</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SelectInput label="Subject Area" options={SUBJECTS} onSelect={(val) => handleSelect('subject', val)} />
            <SelectInput label="Grade Level" options={GRADES} onSelect={(val) => handleSelect('grade', val)} />
            <SelectInput label="Difficulty" options={DIFFICULTIES} onSelect={(val) => handleSelect('difficulty', val)} />
            <SelectInput label="Music Style" options={MUSIC_STYLES} onSelect={(val) => handleSelect('music', val)} />
          </div>
          <ThemeSelector onSelect={(val) => handleSelect('theme', val)} selectedTheme={settings.theme} />
          <button
            type="submit"
            disabled={!isFormComplete()}
            className="w-full text-white font-bold py-3 px-4 rounded-lg text-lg transition duration-300 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-600"
          >
            Start Game
          </button>
        </form>
      </div>
    </div>
  );
};

interface SelectInputProps {
  label: string;
  options: string[];
  onSelect: (value: string) => void;
}

const SelectInput: React.FC<SelectInputProps> = ({ label, options, onSelect }) => (
  <div>
    <label className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
    <select
      onChange={(e) => onSelect(e.target.value)}
      defaultValue=""
      className="block w-full bg-gray-700 border border-gray-600 text-white rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
    >
      <option value="" disabled>Select...</option>
      {options.map(option => <option key={option} value={option}>{option}</option>)}
    </select>
  </div>
);

interface ThemeSelectorProps {
    onSelect: (value: string) => void;
    selectedTheme?: string;
}

const ThemeSelector: React.FC<ThemeSelectorProps> = ({ onSelect, selectedTheme }) => (
    <div>
        <label className="block text-sm font-medium text-gray-300 mb-3">Background Theme</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {Object.entries(THEMES).map(([key, theme]) => (
                <button
                    key={key}
                    type="button"
                    onClick={() => onSelect(key)}
                    className={`p-2 rounded-lg text-center cursor-pointer border-2 transition-all duration-200 ${selectedTheme === key ? 'border-indigo-500 scale-105 shadow-lg' : 'border-gray-600 hover:border-gray-500'}`}
                >
                    <div className={`w-full h-12 rounded ${theme.bg} bg-cover bg-center mb-2`}></div>
                    <span className="text-sm text-white font-semibold">{theme.name}</span>
                </button>
            ))}
        </div>
    </div>
);


export default StartMenu;
