"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

interface SearchFormProps {
  onSearch: (city: string, country: string) => void;
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");

  const handleSearch = () => {
    onSearch(city.trim(), country.trim());
  };

  return (
    <div className="flex flex-col sm:flex-row gap-2 mb-4">
      <div className="flex-1">
        <Label htmlFor="city" className="sr-only">City</Label>
        <Input
          id="city"
          placeholder="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
      </div>
      <div className="flex-1">
        <Label htmlFor="country" className="sr-only">Country Code</Label>
        <Input
          id="country"
          placeholder="Country Code (e.g., IN, US)"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        />
      </div>
      <Button onClick={handleSearch} className="mt-2 sm:mt-0">
        Search
      </Button>
    </div>
  );
}
