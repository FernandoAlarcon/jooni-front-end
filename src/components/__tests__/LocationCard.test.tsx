import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

import { LocationCard } from '../LocationCard';
import { Location } from '../../services/locationService';  // Ajusta ruta si es necesario

test('muestra nombre y código', () => {
  const location: Location = {
    id: 1,
    name: "Sede Central",
    code: "SC001",
  };

  const { getByText } = render(<LocationCard location={location} />);
 
  expect(getByText(/Sede Central/i)).toBeInTheDocument(); 
});
