import React, { useEffect, useState } from 'react';
import Select from 'react-select';
import userManagementApi from '../../api/userManagementApi';

// expects props: selectedDriverId, onChange
const DriverSelector = ({ selectedDriverId, onChange }) => {
  const [options, setOptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDrivers = async () => {
      try {
        const res = await userManagementApi.getAvailableDrivers();
        const data = res && Array.isArray(res) ? res : [];
        const opts = data.map((d) => ({ value: d.driverId, label: `${d.driverName} (${d.licenseNumber || d.driverCode})` }));

        setOptions(opts);
      } catch (e) {

      } finally {
        setLoading(false);
      }
    };
    fetchDrivers();
  }, []);

  const selectedOption = options.find((o) => o.value === selectedDriverId) || null;

  return (
    <Select
      isLoading={loading}
      options={options}
      value={selectedOption}
      onChange={(opt) => onChange(opt ? opt.value : null)}
      placeholder="Chọn tài xế..."
      isClearable
    />
  );
};

export default DriverSelector;
