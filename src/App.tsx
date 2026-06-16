import React, { useState } from 'react';
import { Heart, Mail, Phone, MapPin, Menu, X, Users, BookOpen, Building, Calendar } from 'lucide-react';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigation = [
    { name: 'Home', id: 'home', icon: Building },
    { name: 'About Us', id: 'about', icon: Users },
    { name: 'Events', id: 'events', icon: Calendar }
  ];

  const boardMembers = [
    {
      name: "Rachel Nantongo",
      role: "Founder & Director",
      image: "/Rachael.jpeg",
      description: "Founder of Build Prison Ministries (BPM), and Preacher in prisons for 33 years. She is 72 years old. She worked as Office Administrator in various organisations from 1975, and retired from secular work in 2002, to be fully committed to the ministry. She got married in May 1974, and is a mother to two grown-up sons, and two daughters; and is a grandmother of seven grandchildren."
    },
    {
      name: "Ritah Zaningha Kawesa",
      role: "Children's Ministry Specialist",
      image: "/Rita.jpeg",
      description: "A passionate Children's Church Minister from the age of 16, and is married, with three children. She loves worship music and is a minister with Petra Full Gospel Church. Ritah specialises in Child related soft skills like Etiquette, Public Speaking, and Financial Literacy; and believes that every child, given an opportunity can harness their potential. She holds a Bachelor's degree in Education, and an MA in Peace and Conflict."
    },
    {
      name: "Pst. Chris Nsubuga-Mugga",
      role: "Finance Advisor",
      image: "/Chris.jpeg",
      description: "Has been involved in Prison Ministry since the year 2003. He is a co-pastor with his wife, Lynnet, at Worship Harvest Church - Mukono Location. They have been married for more than 21 years, and together, they have two children - a son and a daughter. He is a certified coach, speaker, trainer and facilitator with Maxwell Leadership and Gravitas Impact Premium coaches; and holds a Bachelor's degree in Entrepreneurship & Small Business Management (Makerere University Business School), and MBA (ESAMI)."
    },
    {
      name: "Edrine Mukalazi",
      role: "Prison Outreach Coordinator",
      image: "/Edrine.jpeg",
      description: "Has ministered in more than 60 Uganda prisons since the year 2012. He is married, and God has blessed them with twins, a boy and a girl. In addition, he holds a BA Education, Makerere University, and is a valued Secondary School educationist."
    },
    {
      name: "Dr. S. P. Kigozi",
      role: "Project  Reintegration advisor",
      image: "/kigozi.jpeg",
      description: "Has been involved and heartily supporting prison ministry for more than 20 years. He is married to Ruth for more than 20 years, during which they've been blessed with four children. He is a member of the worship ministry at Full Gospel Church - Makerere; and passionate about evangelism. By trade, he is a public health researcher and faculty at Makerere University School of Public Health, London School of Hygiene & Tropical Medicine."
    }
  ];

  const HomePage = () => (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-900 to-blue-800 text-white py-20 px-4">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-6xl mx-auto text-center">
          <div className="flex justify-center mb-8">
            <img 
              src="/WhatsApp Image 2025-09-10 at 23.15.34.jpeg" 
              alt="Build Prison Ministries Logo" 
              className="h-24 w-auto"
            />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Transforming Shattered Lives<br />through Faith & Action
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 italic">
            "All things become new" - 2 Corinthians 5:17
          </p>
          <button 
            onClick={() => window.open('mailto:buildpministries@yahoo.com?subject=Donation Inquiry', '_blank')}
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg text-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <Heart className="inline-block mr-2 h-6 w-6" />
            DONATE NOW
          </button>
        </div>
      </div>

      {/* Mission Section */}
      <div className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">Our Mission</h2>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            We restore incarcerated people and their families through spiritual, economic, and social programs.
          </p>
        </div>
      </div>

      {/* What We Do Section */}
      <div className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">What We Do</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-blue-50 p-8 rounded-lg shadow-md">
              <BookOpen className="h-12 w-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Prison Ministry</h3>
              <p className="text-gray-700">Country-wide evangelism and discipleship outreaches to Uganda Prisons.</p>
            </div>
            <div className="bg-orange-50 p-8 rounded-lg shadow-md">
              <Users className="h-12 w-12 text-orange-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Family Support</h3>
              <p className="text-gray-700 mb-4">
                We support families of incarcerated people to restore dignity, reduce trauma, improve wellbeing, and strengthen family bonding.
              </p>
              <p className="text-gray-700 font-medium mb-2">Our services include:</p>
              <ul className="text-gray-700 space-y-1 list-disc list-inside">
                <li>Spiritual counseling, and emotional guidance.</li>
                <li>Income facilitation for financial stability.</li>
                <li>Emergency Relief for urgent crises.</li>
                <li>Home visits and ongoing welfare follow-ups.</li>
                <li>Reunification assistance to bring families together.</li>
              </ul>
            </div>
            <div className="bg-green-50 p-8 rounded-lg shadow-md">
              <BookOpen className="h-12 w-12 text-green-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Education Support</h3>
              <p className="text-gray-700 mb-4">
                Over 90% of our education resources fund Scholarships, School Supplies, Uniforms, Shoes, and Academic Monitoring for children of incarcerated parents. This vital support restores hope, and breaks cycles of intergenerational crime.
              </p>
              <p className="text-gray-700 font-medium mb-2">Selective Household Support:</p>
              <p className="text-gray-700">
                When surplus funds allow, we may occasionally extend assistance to high-risk children from women-led households facing similar vulnerabilities. Families impacted by incarceration remain our primary commitment.
              </p>
            </div>
            <div className="bg-purple-50 p-8 rounded-lg shadow-md">
              <Building className="h-12 w-12 text-purple-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Skills Development</h3>
              <p className="text-gray-700">Planting Income Generating/Skills Development Enterprises for unskilled formerly incarcerated people; while providing working tools or working capital to the skilled.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Board Members Section */}
      <div className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">Our Board</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {boardMembers.map((member, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <div className="flex flex-col items-center mb-4">
                  <div className="w-32 h-32 rounded-full mb-4 border-4 border-orange-100 overflow-hidden bg-gray-100 flex items-center justify-center p-2">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full object-contain rounded-full"
                    />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2 text-center">{member.name}</h3>
                  <p className="text-orange-600 font-medium mb-4 text-center">{member.role}</p>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="py-16 px-4 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Contact Us</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <MapPin className="h-6 w-6 mr-2" />
                Address
              </h3>
              <p className="mb-2">Batusa House, Level 1</p>
              <p className="mb-2">Bulindo Township</p>
              <p className="mb-2">Kira Municipal Council</p>
              <p className="mb-4">Wakiso District, UGANDA</p>
              
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <Mail className="h-6 w-6 mr-2" />
                Email
              </h3>
              <p className="mb-4">buildpministries@yahoo.com</p>
              
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <Phone className="h-6 w-6 mr-2" />
                Phone/WhatsApp
              </h3>
              <p className="mb-1">+256 701656769</p>
              <p className="mb-1">+256 772506203</p>
              <p>+256 751680244</p>
            </div>
            <div className="bg-blue-800 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4">Support Our Mission</h3>
              <p className="mb-6">Your donation can transform lives and bring hope to prisoners and their families across Uganda.</p>
              <button 
                onClick={() => window.open('mailto:buildpministries@yahoo.com?subject=Donation Inquiry', '_blank')}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                Make a Donation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const AboutPage = () => (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-800 to-blue-700 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Us</h1>
          <p className="text-xl md:text-2xl text-blue-100 italic">
            "All things become new!" - 2 Corinthians 5:17
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">Mission</h2>
          <p className="text-xl text-gray-700">
            We restore incarcerated people and their families through spiritual, economic, social programs.
          </p>
        </div>
      </div>

      {/* Vision Section */}
      <div className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">Vision Statement</h2>
          <p className="text-xl text-gray-700 leading-relaxed">
            To have a society where all formerly incarcerated people have the opportunity to become spiritually renewed, economically independent, and fully accepted by their family and community.
          </p>
        </div>
      </div>

      {/* Goal Section */}
      <div className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">Goal</h2>
          <p className="text-xl text-gray-700">
            To equip incarcerated people and their families to become godly, lawful, and self-sufficient members of society.
          </p>
        </div>
      </div>

      {/* History Section */}
      <div className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-8">History</h2>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <p className="text-lg text-gray-700 leading-relaxed">
              Build Prison Ministries (BPM) was formed after a gospel outreach to Luzira Maximum Security Prison by a Women Church Group in the year 1992. Thereafter, the ministry was registered with the Uganda NGO Board on 13th July 2001 under the name 'Build Up Again Ex-prisoners Association (BAP)', that was later changed to Build Prison Ministries for better identification.
            </p>
          </div>
        </div>
      </div>

      {/* Projects Section */}
      <div className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">Our Projects</h2>
          
          <div className="space-y-8">
            <div className="bg-blue-50 p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-blue-800 mb-4">Inside Prison Support Project</h3>
              <div className="mb-4">
                <img 
                  src="/WhatsApp Image 2025-09-10 at 23.15.35.jpeg" 
                  alt="Prison Ministry Outreach" 
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>
              <p className="text-gray-700">
                Evangelism and discipleship outreaches are made regularly to Uganda prisons country-wide. Spiritual and emotional support is given to the incarcerated people, as well as toiletries, mainly soap.
              </p>
            </div>

            <div className="bg-orange-50 p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-orange-800 mb-4">Risky Families Support Project</h3>
              <div className="mb-6">
                <img 
                  src="/rirsky-families.jpeg" 
                  alt="Two boys in school uniforms - Education Program" 
                  className="w-full max-h-96 object-contain rounded-lg"
                />
              </div>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-xl font-semibold text-gray-800 mb-3">(a) Education Program</h4>
                  <p className="text-gray-700">
                    Because many of the children of incarcerated people do not go to school, they are fond of loitering. A number become street children; while the girl children become victims of early marriages, and prostitution. The women caregivers are also often captivated by the same illicit trend too. The cycle of crime also keeps on revolving.
                  </p>
                </div>
                
                <div>
                  <h4 className="text-xl font-semibold text-gray-800 mb-3">(b) The Families Income Program</h4>
                  <p className="text-gray-700">
                    Working capital grants of $200 a year, are provided in installments, to families of incarcerated people to boost family income and wellbeing. These households live in dire poverty. The women heading the households are illiterate, and cannot qualify for well-paid skilled jobs, or Bank loans to start potential businesses due to lack of collateral security. Many resort to petty trades like roasting maize that earns them less than a dollar a day, which income is insufficient to meet the basic domestic needs. Most live in shanty, dilapidated structures, eat one meal a day, cannot afford adequate medical facilities and the children do not go to school.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-green-50 p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-green-800 mb-4">After Custody Support Project</h3>
              <div className="mb-4">
                <img 
                  src="/WhatsApp Image 2025-09-10 at 23.15.36 (1).jpeg" 
                  alt="Car Washing Project" 
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>
              <p className="text-gray-700">
                A Car Washing/Parking Bay providing income generation and skills development for formerly incarcerated people, was set up at Namasuba village, approximately, two miles from Kampala City center, in the year 2002 to 2006. It is to be reactivated as an all Car Service enterprise.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Objectives Section */}
      <div className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">Our Objectives</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-blue-800 mb-3">Prison Ministry Coverage</h3>
              <p className="text-gray-700">To provide consistent spiritual and moral support through evangelism to not less than 50% of the 269 Uganda prison units in twelve years.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-orange-800 mb-3">Salvation Impact</h3>
              <p className="text-gray-700">To produce a total of 36,000 salvations in twelve years—reaching an average of 3,000 individuals annually with the life-changing message of salvation through the Gospel of Jesus Christ.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-green-800 mb-3">Discipleship</h3>
              <p className="text-gray-700">To produce 7,200 committed disciples by providing continuous discipleship teachings that nurture spiritual growth, deepen faith, and equip individuals to live and share the Gospel.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-purple-800 mb-3">Education Support</h3>
              <p className="text-gray-700">To provide quality education to 1,500 children of incarcerated parents, empowering them with knowledge, hope, and opportunity to break the cycle and transform their future.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md md:col-span-2">
              <h3 className="text-lg font-semibold text-red-800 mb-3">Community Engagement</h3>
              <p className="text-gray-700">To establish regular monthly contact with incarcerated people and their families by mobilizing and equipping 50 dedicated prison and community volunteers for consistent outreach, support, and spiritual encouragement.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Core Values Section */}
      <div className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">Our Core Values</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="text-center">
              <h3 className="text-xl font-bold text-blue-800 mb-4">Loyalty</h3>
              <p className="text-gray-700">Being Faithful, Committed, and Dependable in one's life</p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-bold text-orange-800 mb-4">Purity of Heart</h3>
              <p className="text-gray-700">Where there is no deceit, hypocrisy, or pretense in one's heart.</p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-bold text-green-800 mb-4">Valuing God's Word</h3>
              <p className="text-gray-700">Living a life of obedience to God's word.</p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-bold text-purple-800 mb-4">Diligence</h3>
              <p className="text-gray-700">Being hard working.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const EventsPage = () => (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-800 to-purple-700 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Events</h1>
          <p className="text-xl text-purple-100">
            Celebrating milestones in our journey of transformation
          </p>
        </div>
      </div>

      {/* Events Section */}
      <div className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="space-y-12">
            <div className="bg-blue-50 p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-blue-800 mb-6">Launch of the Car Washing/Parking Bay (2002)</h3>
              <div className="grid md:grid-cols-2 gap-6 items-center">
                <div>
                  <p className="text-gray-700 mb-4">
                    An Income/Job Generating Project for formerly incarcerated people that provided sustainable employment opportunities and skills development.
                  </p>
                  <p className="text-gray-600 text-sm">
                    This initiative helped 20 formerly incarcerated people at a time, providing them with the means to reintegrate into society and support their families.
                  </p>
                </div>
                <div>
                  <img 
                    src="/car-washing.jpeg" 
                    alt="Car Washing Project Launch" 
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
              </div>
            </div>

            <div className="bg-orange-50 p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-orange-800 mb-6">End of Year Get-Together</h3>
              <div className="grid md:grid-cols-2 gap-6 items-center">
                <div>
                  <img 
                    src="/endofyear.jpeg" 
                    alt="Annual Get-Together" 
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
                <div>
                  <p className="text-gray-700 mb-4">
                    Annual gathering for families of incarcerated people for fellowship, encouragement, and celebration.
                  </p>
                  <p className="text-gray-600 text-sm">
                    These gatherings strengthen bonds within the community and provide a platform for sharing testimonies of transformation and hope.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Join Our Mission</h2>
          <p className="text-lg text-gray-700 mb-8">
            Every event we organize, every life we touch, is made possible through the generous support of people like you.
          </p>
          <button 
            onClick={() => window.open('mailto:buildpministries@yahoo.com?subject=Partnership Inquiry', '_blank')}
            className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Partner With Us
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <img 
                src="/WhatsApp Image 2025-09-10 at 23.15.34.jpeg" 
                alt="Build Prison Ministries" 
                className="h-12 w-auto"
              />
              <div className="hidden md:block">
                <h1 className="text-xl font-bold text-gray-800">Build Prison Ministries</h1>
                <p className="text-sm text-gray-600">Transforming Lives Through Faith</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentPage(item.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                      currentPage === item.id
                        ? 'bg-blue-100 text-blue-800 font-semibold'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.name}</span>
                  </button>
                );
              })}
              <button 
                onClick={() => window.open('mailto:buildpministries@yahoo.com?subject=Donation Inquiry', '_blank')}
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors flex items-center space-x-2"
              >
                <Heart className="h-5 w-5" />
                <span>Donate</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-gray-100 text-gray-700"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden pb-4">
              <div className="space-y-2">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setCurrentPage(item.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                        currentPage === item.id
                          ? 'bg-blue-100 text-blue-800 font-semibold'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span>{item.name}</span>
                    </button>
                  );
                })}
                <button 
                  onClick={() => {
                    window.open('mailto:buildpministries@yahoo.com?subject=Donation Inquiry', '_blank');
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white px-4 py-3 rounded-lg font-semibold transition-colors flex items-center space-x-3"
                >
                  <Heart className="h-5 w-5" />
                  <span>Donate</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Page Content */}
      <main>
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'events' && <EventsPage />}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img 
                  src="/WhatsApp Image 2025-09-10 at 23.15.34.jpeg" 
                  alt="Build Prison Ministries" 
                  className="h-10 w-auto"
                />
                <h3 className="text-xl font-bold">Build Prison Ministries</h3>
              </div>
              <p className="text-gray-400">
                Transforming lives through faith and action across Uganda's prison system.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-2 text-gray-400">
                <p className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>buildpministries@yahoo.com</span>
                </p>
                <p className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>+256 701656769</span>
                </p>
                <p className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4" />
                  <span>Batusa House, Bulindo Township, Uganda</span>
                </p>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Our Mission</h4>
              <p className="text-gray-400 text-sm">
                "All things become new" - 2 Corinthians 5:17. 
                We believe in the power of transformation through faith.
              </p>
              <button 
                onClick={() => window.open('mailto:buildpministries@yahoo.com?subject=Support Inquiry', '_blank')}
                className="mt-4 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
              >
                Support Our Work
              </button>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Build Prison Ministries. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;