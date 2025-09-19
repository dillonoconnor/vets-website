import React, { useEffect } from 'react';
import { wrapWithBreadcrumb } from './utils';
import { fetchBranches } from './utils/serviceBranches';
import { SERVICE_BRANCHES } from './constants';

export const Form526Entry = () => {
  useEffect(() => fetchBranches(), []);

  const branchStore = window.sessionStorage.getItem(SERVICE_BRANCHES);
  const parsedBranches = branchStore ? JSON.parse(branchStore) : [];

  return wrapWithBreadcrumb(
    'Service Branches',
    <ul>
      {parsedBranches.map((branch, idx) => (
        <li key={idx}>{branch}</li>
      ))}
    </ul>,
  );
};

export default Form526Entry;
