import bcrypt from 'bcrypt';

const verifyPassword = async (password: string, passFromDB: string): Promise<boolean> => {
  const passwordMatch = await bcrypt.compare(password, passFromDB);
  return passwordMatch;
};

export default verifyPassword;
