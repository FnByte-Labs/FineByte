import { Settings as SettingsIcon } from 'lucide-react';

export default function Settings() {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-gold-primary/10 rounded-[2px] flex items-center justify-center">
          <SettingsIcon className="w-5 h-5 text-gold-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-display font-light text-black">Settings</h1>
          <p className="text-sm text-medium-gray">Manage your account and preferences</p>
        </div>
      </div>

      <div className="bg-white border border-light-gray rounded-[2px] p-8 text-center">
        <p className="text-medium-gray">Settings panel coming soon...</p>
      </div>
    </div>
  );
}
