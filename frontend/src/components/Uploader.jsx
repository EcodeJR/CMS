import { useState } from 'react';
import { api } from '../lib/axios';

export default function Uploader({ onUploaded }) {
  const [loading, setLoading] = useState(false);

  const handle = async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    const form = new FormData();
    form.append('file', file);
    setLoading(true);
    try {
      const { data } = await api.post('/uploads', form, { headers: { 'Content-Type': 'multipart/form-data' } });
      onUploaded?.(data.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <input type="file" onChange={handle} />
      {loading && <span>Uploading…</span>}
    </div>
  );
}
