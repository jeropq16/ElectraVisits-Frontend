import React, { useState } from 'react';
import TextInput from '../common/TextInput';
import Button from '../common/Button';
import './NicSearchBar.css';

interface NicSearchBarProps {
    onSearch: (nic: string) => void;
    loading?: boolean;
}

const NicSearchBar: React.FC<NicSearchBarProps> = ({ onSearch, loading = false }) => {
    const [nic, setNic] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (nic.trim()) {
            onSearch(nic.trim());
        }
    };

    return (
        <form onSubmit={handleSubmit} className="nic-search-bar">
            <div className="nic-search-input">
                <TextInput
                    label="Buscar citas por NIC"
                    value={nic}
                    onChange={setNic}
                    placeholder="Ingresa el NIC del cliente"
                />
            </div>
            <Button type="submit" variant="primary" disabled={loading || !nic.trim()}>
                {loading ? 'Buscando...' : 'Buscar'}
            </Button>
        </form>
    );
};

export default NicSearchBar;
