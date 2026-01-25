import React, { useEffect, useState } from "react";
import TabsHeader from "./TabsHeader";
import TabsContent from "./TabsContent";

const UniversalProducts: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [tabsData, setTabsData] = useState([]); // State to store fetched data
  const [isLoading, setIsLoading] = useState(true); // Add loading state

  // Fetching tabsData from API
  useEffect(() => {
    const fetchTabsData = async () => {
      setIsLoading(true); // Set loading to true before fetch
      try {
        const response = await fetch("/api/tabsData"); // Fetching data from API endpoint
        const data = await response.json(); // Parsing JSON data
        console.log("response:", response);
        console.log("Fetched tabs data:", data); // Logging fetched data
        setTabsData(data); // Storing data in state
        console.log(data); // Console logging the data
      } catch (error) {
        console.error("Failed to fetch tabs data:", error);
      } finally {
        setIsLoading(false); // Set loading to false after fetch (success or error)
      }
    };

    fetchTabsData(); // Call the async function
  }, []); // Empty dependency array to run only once on mount

  if (isLoading) {
    return <div>Loading tabs data...</div>; // Or a more sophisticated loading indicator
  }

  return (
    <section>
      <div className="dark:bg-blackTwo bg-whiteTwo py-10">
        <h2 className="text-center text-2xl md:4xl font-bold mb-6 px-6">
          UNIVERSAL PRODUCTS WE PROVIDE
        </h2>

        <div className="container mx-auto">
          <div className="mx-4 bg-whiteOne dark:bg-blackOne">
            {/* Child Component Handling Tabs */}
            <TabsHeader
              tabsData={tabsData}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />

            {/* Tab Content with Image */}
            {tabsData.length > 0 && (
              <TabsContent tabsData={tabsData} activeTab={activeTab} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default UniversalProducts;
