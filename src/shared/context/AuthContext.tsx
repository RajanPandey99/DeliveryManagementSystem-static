import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  getFarmerRecordBySamagraId,
  saveFarmerRecord,
  INITIAL_MOCK_FARMERS,
} from '../data/farmerDatabase';

export interface UserProfile {
  role: 'farmer' | 'officer' | 'vendor' | 'admin';
  name: string;
  nameHi: string;
  fatherName?: string;
  fatherNameHi?: string;
  regId: string;
  samagraId?: string;
  mobile?: string;
  category?: string;
  district?: string;
  districtHi?: string;
  block?: string;
  blockHi?: string;
  village?: string;
  villageHi?: string;
  address?: string;
  khasraNo?: string;
  addedKhasras?: Array<{ khasraNo: string; area: string }>;
  totalArea?: string;
  totalLandArea?: string;
  accountHolderName?: string;
  accountNumber?: string;
  bankBranch?: string;
  ifscCode?: string;
  bankAccount?: string;
  aadhaar?: string;
  landType?: string;
  irrigationMethod?: string;
  waterQuality?: string;
  waterLoggingProblem?: string;
  drainageFacility?: string;
  roadCondition?: string;
  distanceFromCity?: string;
  infrastructureStatus?: string;
  residenceOnFarm?: string;
  farmerEducation?: string;
  incomeSource?: string;
  machineryStatus?: string;
  horticultureCropArea?: string;
  isDbtLinked: boolean;
  isLandMapped: boolean;
  isFaceCaptured: boolean;
  capturedPhoto?: string;
  isProfileComplete?: boolean;
  loginMethod: 'samagra' | 'mobile' | 'farmer_id' | 'password' | 'officer' | 'vendor';
  isSamagraLinked: boolean;
}

export interface VendorRatingData {
  rating: number;
  tags: string[];
  remark: string;
  submitted: boolean;
}

interface AuthContextType {
  user: UserProfile | null;
  isLoggedIn: boolean;
  login: (userData: Partial<UserProfile>) => void;
  logout: () => void;
  updateUser: (partial: Partial<UserProfile>) => void;
  linkDbt: () => void;
  mapLand: () => void;
  captureFace: (photoUrl?: string) => void;
  removeFaceData: () => void;
  showRatingModal: boolean;
  setShowRatingModal: (show: boolean) => void;
  isSamagraLinked: boolean;
  linkSamagra: (samagraId?: string) => void;
  ratingData: VendorRatingData | null;
  submitRating: (rating: number, tags: string[], remark: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Purge legacy persistent localStorage login flags so public portal always starts unauthenticated
  try {
    localStorage.removeItem('mpfsts_user');
    localStorage.removeItem('mpfsts_logged_in');
  } catch {}

  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = sessionStorage.getItem('mpfsts_session_user');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.name) {
          return parsed;
        }
      }
    } catch {
      // fallback
    }
    return null;
  });

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return user !== null;
  });

  const [showRatingModal, setShowRatingModal] = useState<boolean>(false);
  const [isSamagraLinked, setIsSamagraLinked] = useState<boolean>(() => {
    return user ? user.isSamagraLinked : true;
  });

  const [ratingData, setRatingData] = useState<VendorRatingData | null>(null);

  useEffect(() => {
    if (user) {
      setIsLoggedIn(true);
      setIsSamagraLinked(user.isSamagraLinked);
      try {
        sessionStorage.setItem('mpfsts_session_user', JSON.stringify(user));
      } catch {}
    } else {
      setIsLoggedIn(false);
      try {
        sessionStorage.removeItem('mpfsts_session_user');
      } catch {}
    }
  }, [user]);

  const login = (userData: Partial<UserProfile>) => {
    const samagraId = userData.samagraId || '123456789';
    const fallbackRecord =
      getFarmerRecordBySamagraId(samagraId) || INITIAL_MOCK_FARMERS['123456789'];

    const isSamagra = userData.loginMethod === 'samagra' || userData.isSamagraLinked !== false;
    const newUser: UserProfile = {
      role: userData.role || 'farmer',
      name: userData.name || fallbackRecord.name,
      nameHi: userData.nameHi || fallbackRecord.nameHi,
      fatherName: userData.fatherName || fallbackRecord.fatherName,
      fatherNameHi: userData.fatherNameHi || fallbackRecord.fatherNameHi,
      regId: userData.regId || fallbackRecord.regId,
      samagraId: samagraId,
      mobile: userData.mobile || fallbackRecord.mobile,
      category: userData.category || fallbackRecord.category,
      district: userData.district || fallbackRecord.district,
      districtHi: userData.districtHi || fallbackRecord.districtHi,
      block: userData.block || fallbackRecord.block,
      blockHi: userData.blockHi || fallbackRecord.blockHi,
      village: userData.village || fallbackRecord.village,
      villageHi: userData.villageHi || fallbackRecord.villageHi,
      address: userData.address || fallbackRecord.address,
      khasraNo: userData.khasraNo || fallbackRecord.khasraNo,
      addedKhasras: userData.addedKhasras || fallbackRecord.addedKhasras || [],
      totalArea: userData.totalArea || fallbackRecord.totalArea,
      totalLandArea: userData.totalLandArea || fallbackRecord.totalLandArea,
      accountHolderName: userData.accountHolderName || fallbackRecord.accountHolderName,
      accountNumber: userData.accountNumber || fallbackRecord.accountNumber,
      bankBranch: userData.bankBranch || fallbackRecord.bankBranch,
      ifscCode: userData.ifscCode || fallbackRecord.ifscCode,
      bankAccount: userData.bankAccount || fallbackRecord.bankAccount,
      aadhaar: userData.aadhaar || fallbackRecord.aadhaar,
      landType: userData.landType || fallbackRecord.landType,
      irrigationMethod: userData.irrigationMethod || fallbackRecord.irrigationMethod,
      waterQuality: userData.waterQuality || fallbackRecord.waterQuality,
      waterLoggingProblem: userData.waterLoggingProblem || fallbackRecord.waterLoggingProblem,
      drainageFacility: userData.drainageFacility || fallbackRecord.drainageFacility,
      roadCondition: userData.roadCondition || fallbackRecord.roadCondition,
      distanceFromCity: userData.distanceFromCity || fallbackRecord.distanceFromCity,
      infrastructureStatus: userData.infrastructureStatus || fallbackRecord.infrastructureStatus,
      residenceOnFarm: userData.residenceOnFarm || fallbackRecord.residenceOnFarm,
      farmerEducation: userData.farmerEducation || fallbackRecord.farmerEducation,
      incomeSource: userData.incomeSource || fallbackRecord.incomeSource,
      machineryStatus: userData.machineryStatus || fallbackRecord.machineryStatus,
      horticultureCropArea: userData.horticultureCropArea || fallbackRecord.horticultureCropArea,
      isDbtLinked:
        userData.isDbtLinked !== undefined ? userData.isDbtLinked : fallbackRecord.isDbtLinked,
      isLandMapped:
        userData.isLandMapped !== undefined ? userData.isLandMapped : fallbackRecord.isLandMapped,
      isFaceCaptured:
        userData.isFaceCaptured !== undefined
          ? userData.isFaceCaptured
          : fallbackRecord.isFaceCaptured,
      isProfileComplete:
        userData.isProfileComplete !== undefined
          ? userData.isProfileComplete
          : (fallbackRecord.isProfileComplete ?? false),
      loginMethod: userData.loginMethod || 'samagra',
      isSamagraLinked: isSamagra,
    };

    setUser(newUser);
    setIsLoggedIn(true);
    setIsSamagraLinked(isSamagra);
    try {
      sessionStorage.removeItem('mpfsts_rating_dismissed');
    } catch {}
    if (newUser.isProfileComplete) {
      setShowRatingModal(true);
    } else {
      setShowRatingModal(false);
    }
  };

  const updateUser = (partial: Partial<UserProfile>) => {
    if (!user) return;
    const updated = { ...user, ...partial };
    setUser(updated);
    try {
      sessionStorage.setItem('mpfsts_session_user', JSON.stringify(updated));
      if (updated.samagraId) {
        const fullRecord = getFarmerRecordBySamagraId(updated.samagraId);
        if (fullRecord) {
          saveFarmerRecord({
            ...fullRecord,
            ...updated,
            name: updated.name || fullRecord.name,
            nameHi: updated.nameHi || fullRecord.nameHi,
            isDbtLinked: updated.isDbtLinked,
            isLandMapped: updated.isLandMapped,
            isFaceCaptured: updated.isFaceCaptured,
          });
        }
      }
    } catch {}
  };

  const linkDbt = () => {
    if (!user) return;
    const cleanAcc = user.bankAccount
      ? user.bankAccount.replace('(No DBT)', '(DBT Active)')
      : 'SBI • XXXXXXXX4471 (DBT Active)';
    const accHolder =
      user.accountHolderName && user.accountHolderName !== 'लंबित / Pending'
        ? user.accountHolderName
        : user.nameHi;
    const accNum = user.accountNumber || '40912389912';
    updateUser({
      isDbtLinked: true,
      bankAccount: cleanAcc.includes('DBT') ? cleanAcc : `${cleanAcc} (DBT Active)`,
      accountHolderName: accHolder,
      accountNumber: accNum,
    });
  };

  const mapLand = () => {
    if (!user) return;
    updateUser({
      isLandMapped: true,
      khasraNo: user.khasraNo ? user.khasraNo.replace('(Unmapped)', '').trim() : '45/1',
      totalArea: user.totalArea && user.totalArea !== '0.00' ? user.totalArea : '1.80',
      totalLandArea:
        user.totalLandArea && user.totalLandArea !== '0.00' ? user.totalLandArea : '1.80',
    });
  };

  const captureFace = (photoUrl?: string) => {
    if (!user) return;
    updateUser({
      isFaceCaptured: true,
      capturedPhoto: photoUrl || user.capturedPhoto,
    });
  };

  const removeFaceData = () => {
    if (!user) return;
    const updated: UserProfile = {
      ...user,
      isFaceCaptured: false,
      capturedPhoto: undefined,
    };
    setUser(updated);
    try {
      sessionStorage.setItem('mpfsts_session_user', JSON.stringify(updated));
      if (updated.samagraId) {
        const fullRecord = getFarmerRecordBySamagraId(updated.samagraId);
        if (fullRecord) {
          const rec = {
            ...fullRecord,
            ...updated,
            isFaceCaptured: false,
            capturedPhoto: undefined,
          };
          saveFarmerRecord(rec);
        }
      }
    } catch {}
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
    setShowRatingModal(false);
    try {
      sessionStorage.removeItem('mpfsts_session_user');
      sessionStorage.removeItem('mpfsts_rating_dismissed');
      localStorage.removeItem('mpfsts_user');
      localStorage.removeItem('mpfsts_logged_in');
    } catch {}
  };

  // One update, so the flag and the newly verified member ID are written together — writing
  // them in two calls would have the second overwrite the first from stale state.
  const linkSamagra = (samagraId?: string) => {
    setIsSamagraLinked(true);
    if (user) {
      updateUser(samagraId ? { isSamagraLinked: true, samagraId } : { isSamagraLinked: true });
    }
  };

  const submitRating = (rating: number, tags: string[], remark: string) => {
    setRatingData({
      rating,
      tags,
      remark,
      submitted: true,
    });
    try {
      sessionStorage.setItem('mpfsts_rating_dismissed', 'true');
    } catch {}
    setShowRatingModal(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn,
        login,
        logout,
        updateUser,
        linkDbt,
        mapLand,
        captureFace,
        removeFaceData,
        showRatingModal,
        setShowRatingModal,
        isSamagraLinked,
        linkSamagra,
        ratingData,
        submitRating,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
