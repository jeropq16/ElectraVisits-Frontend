
export const isRequired = (value: string): boolean => {
    return value.trim().length > 0;
};

export const isValidDate = (dateString: string): boolean => {
    if (!dateString) return false;

    const selectedDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0); 

    return selectedDate >= today;
};

export const isValidNIC = (nic: string): boolean => {
    return isRequired(nic) && nic.length >= 3;
};

export const isValidPassword = (password: string): boolean => {
    return password.length >= 6;
};
