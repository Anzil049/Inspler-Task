import React, { useState } from 'react';
import DashboardLayout from './layouts/DashboardLayout';
import LinkManager from './components/LinkManager';
import ProfileHeader from './components/ProfileHeader';
import MobilePreview from './components/MobilePreview';
import profileImg from './assets/Inspler.jpg';

function App() {
  const [activeTab, setActiveTab] = useState('links');

  const [profile, setProfile] = useState({
    name: "Inspler",
    bio: "eCommerce & Digital Marketing",
    image: profileImg, // Using a consistent seed
    username: "inspler"
  });

  const [links, setLinks] = useState([
    { id: "1", title: "My Website", url: "https://personal-portfolio-zeta-navy.vercel.app/", active: true, image: null },
    { id: "2", title: "Instagram", url: "https://www.instagram.com/anzil__0.8/", active: true, image: null },
    { id: "3", title: "LinkedIn", url: "https://linkedin.com/in/anzil049", active: true, image: null },
  ]);

  return (
    <DashboardLayout
      activeTab={activeTab}
      onTabChange={setActiveTab}
      profile={profile}
      links={links}
    >
      {/* Dynamic Content based on Active Tab */}
      {activeTab === 'links' && (
        <>
          <ProfileHeader profile={profile} />

          <div className="mb-6">
            <h2 className="text-xl font-bold mb-2">My Links</h2>
            <p className="text-gray-500 mb-4">Add and manage your links here.</p>
            <LinkManager links={links} setLinks={setLinks} />
          </div>
        </>
      )}

      {activeTab === 'preview' && (
        <div className="flex justify-center py-8">
          <MobilePreview profile={profile} links={links} />
        </div>
      )}

      {activeTab === 'appearance' && (
        <div className="text-center py-20 text-gray-500">
          Appearance settings coming soon.
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="text-center py-20 text-gray-500">
          Analytics dashboard coming soon.
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="text-center py-20 text-gray-500">
          Settings panel coming soon.
        </div>
      )}

    </DashboardLayout>
  );
}

export default App;
