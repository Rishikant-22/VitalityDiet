import React from 'react';
import Sidebar from '../components/Sidebar';
import TopAppBar from '../components/TopAppBar';
import WeeklyCalendar from '../components/WeeklyCalendar';
import MealGrid from '../components/MealGrid';
import NutritionalSummary from '../components/NutritionalSummary';
import GroceryList from '../components/GroceryList';
import DashboardFooter from '../components/DashboardFooter';
import FloatingActionButton from '../components/FloatingActionButton';

const MealPlannerPage = ({ onNavigate }) => {
  const [selectedDay, setSelectedDay] = React.useState('17');
  const [meals, setMeals] = React.useState([
    {
      id: 1,
      name: 'Berry Bliss Acai Bowl',
      type: 'breakfast',
      calories: 420,
      protein: 12,
      carbs: 58,
      fat: 8,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVZqxa2nOluFSIceCUgZEKc2di5zypiHMdWUK963rA-tVygQdIVHbOvzns03fIupArsugl7jRX_9seBJmmsbHtpTaRdOXy9Q6D0dfDXbNSlqNjO2nFd6d_mQ1dStYCYv_EMfrJj2Cvrn6IfB2UO47MqHziDLbj1YOJ1UdLPVVQUN7ZzlxNioC3s5XGnHhY5BH2oe-teORIm3nSG0cyLc9uYBFq7Sci3Xuc5G2DRKKtpKCwOZ-xMAxYTqU_ttKdHdgKOu2oirpnWNB_',
      logged: false,
    },
    {
      id: 2,
      name: 'Grilled Salmon Salad',
      type: 'lunch',
      calories: 580,
      protein: 34,
      carbs: 12,
      fat: 22,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuANE-HH9PhyuSjSroSWzl3J7Z7xc7_x60_dgiDGp0mj4kNJflakkqIR6fS9WvdJQwXGmkNjm8IEWLe7BEhuoQw5fayB98cqTTR5dSU5cSMhwLn5FuUI9rDK8sc_GgLURBDwACWfGPZTrkouFtR51KfonRTAkqFL9H1fgkudTFj_Ewggaq2b9orgA_hPpltXCLfBYUbU8ICpDkrdNad8OMh6ujYN5M2Hd2zuqpZK4ucKqJbqAyd-v4DiiVM3HQU9mE1oYL4vCSuh9HIU',
      logged: false,
    },
    {
      id: 3,
      name: 'Herb Beef Tenderloin',
      type: 'dinner',
      calories: 720,
      protein: 48,
      carbs: 28,
      fat: 18,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVYp_SsxaHRkg8kv3jLkvn6gLN4526u_kIno5j2osMHtAtouOdcwKtyoH187RskC0a6nLiKWbxtMLUw3GGrC-ye5XG0gpu2CLS1COXz0bW-iD_LZHCowxPUtnmkyRGp6eFXwFiEvGr9ImtitpbbEfhx3JT0NGijlPjRdVPT1zDVrNYdL7xufNSzgAh0_TWSa8_4z7d2VF5MeC1nQ2SGChW5b6Jqo7_0N5DMFy-HmVRtMsiWOzQZKjaMBoeKlG6EPmsaa4OxPkyPbru',
      logged: false,
    },
    {
      id: 4,
      name: 'Almond Greek Yogurt',
      type: 'snacks',
      calories: 210,
      protein: 15,
      carbs: 8,
      fat: 10,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBT35l4x7Vvt5tWNiCYAetZ0H1tpceNN89Mc_Ce0xl8q0_pK7wKPgEWg1deiDrkCL6oNIQfaOynttW7roMPtbAVtENhsYeKGbD14R0YxAc9h0lMXsINizwCnlBo3Pv8BQriUTsJVLH0qMaXX7xG0eHxK-N71UKaZeIIsOsF_v_T5K5VNA8AuOdAmLq6vVQUAlQ7zjxgZIPOwFcRBu5oxw1TY_pZyHXPwdDovWNI9962umFbq_Xc4dq5BX1adhYoFfPrxcbIYBSL-xJ5',
      logged: false,
    },
  ]);

  const handleLogMeal = (mealId) => {
    setMeals(meals.map(meal => 
      meal.id === mealId ? { ...meal, logged: true } : meal
    ));
  };

  const handleSwapMeal = (mealId) => {
    console.log('Swapping meal:', mealId);
    // AI meal swap logic would go here
  };

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar Navigation */}
      <Sidebar onNavigate={onNavigate} currentPage="meals" />

      {/* Main Content */}
      <main className="ml-64 min-h-screen w-full">
        <TopAppBar title="Meal Planner" />
        
        <div className="px-lg pb-xl max-w-container-max mx-auto">
          {/* Weekly Calendar */}
          <WeeklyCalendar selectedDay={selectedDay} onSelectDay={setSelectedDay} />

          {/* Meal Grid */}
          <MealGrid 
            meals={meals}
            onLogMeal={handleLogMeal}
            onSwapMeal={handleSwapMeal}
          />

          {/* Nutritional Summary & Grocery List */}
          <section className="mt-lg grid grid-cols-1 md:grid-cols-3 gap-lg">
            <NutritionalSummary meals={meals} />
            <GroceryList />
          </section>
        </div>

        {/* Footer */}
        <DashboardFooter />
      </main>

      {/* Floating Action Button */}
      <FloatingActionButton />
    </div>
  );
};

export default MealPlannerPage;
