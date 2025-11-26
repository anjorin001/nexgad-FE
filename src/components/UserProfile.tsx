import {
  CheckCircle,
  Edit2,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Phone,
  Save,
  Trash2,
  User,
  X,
} from "lucide-react";
import React, { useMemo, useState } from "react";
import { useToast } from "../utils/ToastNotification";
import Loader from "./nexgadMidPageLoader";
import ChangePasswordModal from "./userProfileComponents/ChangePasswordModal";
import CircularProgress from "./userProfileComponents/CircularProgress";
import ConfirmModal from "./userProfileComponents/DeleteAccountModal";

export interface UserData {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  address1?: string;
  address2?: string;
  language: string;
  joinedDate: string;
}

interface UserProfileProps {
  userData: UserData;
  onUpdateProfile?: (updatedData: Partial<UserData>) => void;
  onChangePassword?: (currentPassword: string, newPassword: string) => void;
  onLogout?: () => void;
  onDeleteAccount?: () => void;
  isLoading: boolean;
}

export const UserProfile: React.FC<UserProfileProps> = ({
  userData,
  onUpdateProfile,
  onChangePassword,
  onLogout,
  onDeleteAccount,
  isLoading,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const toast = useToast();

  const [editData, setEditData] = useState<Partial<UserData>>(userData);

  const profileCompletion = useMemo(() => {
    const requiredFields = [
      userData.firstName,
      userData.lastName,
      userData.email,
      userData.phoneNumber,
    ];

    const optionalFields = [userData.address1, userData.address2];

    const completedRequired = requiredFields.filter(
      (field) => field && field.trim() !== ""
    ).length;
    const completedOptional = optionalFields.filter(
      (field) => field && field.trim() !== ""
    ).length;

    const requiredScore = (completedRequired / requiredFields.length) * 80;
    const optionalScore = (completedOptional / optionalFields.length) * 20;

    return Math.round(requiredScore + optionalScore);
  }, [userData]);

  const handleEditSave = () => {
    if (onUpdateProfile) {
      onUpdateProfile(editData);
    }
    setIsEditing(false);
  };

  const handleEditCancel = () => {
    setEditData(userData);
    setIsEditing(false);
  };

  const handlePasswordChange = (data: {
    current: string;
    new: string;
    confirm: string;
  }) => {
    setIsChangingPassword(true);
    if (data.new !== data.confirm) {
      toast.error(
        "Password Update",
        "New passwords do not match confirm password"
      );
      return;
    }
    if (data.new.length < 8) {
      toast.error(
        "Password Update",
        "Password must be at least 8 characters long"
      );
      return;
    }
    if (onChangePassword) {
      onChangePassword(data.current, data.new);
    }
  };

  const handleDeleteAccount = () => {
    if (onDeleteAccount) {
      onDeleteAccount();
    }
    setIsDeleting(true);
  };

  const getInitials = () => {
    return `${userData.firstName.charAt(0)}${userData.lastName.charAt(
      0
    )}`.toUpperCase();
  };

  return (
    <>
      {isLoading ? (
        <Loader
          fullScreen={true}
          size={64}
          thickness={1}
          label="Updating profile info"
        />
      ) : (
        <div className="min-h-screen p-4">
          <div className="max-w-4xl mx-auto space-y-4">
            {/* Header Card */}
            <div className="bg-[#1B3C53] rounded-lg p-6 text-white">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-xl font-bold border-2 border-white/30 shrink-0">
                  {getInitials()}
                </div>
                <div className="flex-1 min-w-0">
                  <h1 className="text-xl font-bold mb-1 truncate">
                    {userData.firstName} {userData.lastName}
                  </h1>
                  <p className="text-white/80 text-sm mb-2 truncate">
                    {userData.email}
                  </p>
                  {userData.joinedDate && (
                    <p className="text-white/70 text-xs">
                      Member since{" "}
                      {new Date(userData.joinedDate).toLocaleDateString(
                        "en-US",
                        {
                          year: "numeric",
                          month: "long",
                        }
                      )}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/20">
                <div className="flex items-center gap-3">
                  <CircularProgress percentage={profileCompletion} />
                  <div>
                    <p className="text-sm text-white/80">Profile Complete</p>
                    {profileCompletion === 100 && (
                      <div className="flex items-center gap-1 text-green-300">
                        <CheckCircle className="w-3 h-3" />
                        <span className="text-xs">All done!</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-4">
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white/20 text-white rounded-md hover:bg-white/30 transition-colors text-sm font-medium"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={() => setIsChangingPassword(true)}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white text-[#1B3C53] rounded-md hover:bg-white/90 transition-colors text-sm font-medium"
                >
                  <Lock className="w-4 h-4" />
                  Password
                </button>
              </div>
            </div>

            {/* Personal Information */}
            <div className="bg-white rounded-lg p-6">
              <h2 className="text-lg font-bold text-[#1B3C53] mb-4 flex items-center gap-2">
                <User className="w-5 h-5" />
                Personal Information
              </h2>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#456882] mb-1.5">
                      First Name <span className="text-red-500">*</span>
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editData.firstName || ""}
                        onChange={(e) =>
                          setEditData((prev) => ({
                            ...prev,
                            firstName: e.target.value,
                          }))
                        }
                        className="w-full px-3 py-2 border border-[#CBDCEB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#456882] text-sm"
                        placeholder="First name"
                      />
                    ) : (
                      <p className="text-[#1B3C53] font-medium bg-gray-50 p-2 rounded-md text-sm">
                        {userData.firstName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#456882] mb-1.5">
                      Last Name <span className="text-red-500">*</span>
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editData.lastName || ""}
                        onChange={(e) =>
                          setEditData((prev) => ({
                            ...prev,
                            lastName: e.target.value,
                          }))
                        }
                        className="w-full px-3 py-2 border border-[#CBDCEB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#456882] text-sm"
                        placeholder="Last name"
                      />
                    ) : (
                      <p className="text-[#1B3C53] font-medium bg-gray-50 p-2 rounded-md text-sm">
                        {userData.lastName}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-[#456882] mb-1.5 flex items-center gap-1">
                    <Mail className="w-3 h-3" />
                    Email <span className="text-red-500">*</span>
                  </label>
                  <p className="text-[#1B3C53] font-medium bg-gray-50 p-2 rounded-md text-sm">
                    {userData.email}
                  </p>
                </div>

                <div>
                  <label className="text-xs font-medium text-[#456882] mb-1.5 flex items-center gap-1">
                    <Phone className="w-3 h-3" />
                    Phone <span className="text-red-500">*</span>
                  </label>
                  {isEditing ? (
                    <input
                      type="tel"
                      value={editData.phoneNumber || ""}
                      onChange={(e) =>
                        setEditData((prev) => ({
                          ...prev,
                          phoneNumber: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 border border-[#CBDCEB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#456882] text-sm"
                      placeholder="+234 xxx xxx xxxx"
                    />
                  ) : (
                    <p className="text-[#1B3C53] font-medium bg-gray-50 p-2 rounded-md text-sm">
                      {userData.phoneNumber}
                    </p>
                  )}
                </div>

                <div>
                  <label className="text-xs font-medium text-[#456882] mb-1.5 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    Address 1 <span className="text-gray-400">(Optional)</span>
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editData.address1 || ""}
                      onChange={(e) =>
                        setEditData((prev) => ({
                          ...prev,
                          address1: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 border border-[#CBDCEB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#456882] text-sm"
                      placeholder="Primary address"
                    />
                  ) : (
                    <p className="text-[#1B3C53] font-medium bg-gray-50 p-2 rounded-md text-sm">
                      {userData.address1 || "Not provided"}
                    </p>
                  )}
                </div>

                <div>
                  <label className="text-xs font-medium text-[#456882] mb-1.5 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    Address 2 <span className="text-gray-400">(Optional)</span>
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editData.address2 || ""}
                      onChange={(e) =>
                        setEditData((prev) => ({
                          ...prev,
                          address2: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 border border-[#CBDCEB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#456882] text-sm"
                      placeholder="Secondary address"
                    />
                  ) : (
                    <p className="text-[#1B3C53] font-medium bg-gray-50 p-2 rounded-md text-sm">
                      {userData.address2 || "Not provided"}
                    </p>
                  )}
                </div>
              </div>

              {isEditing && (
                <div className="flex gap-3 mt-6 pt-6 border-t border-[#CBDCEB]">
                  <button
                    onClick={handleEditSave}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#1B3C53] text-white rounded-md hover:bg-[#456882] transition-colors text-sm font-medium"
                  >
                    <Save className="w-4 h-4" />
                    Save
                  </button>
                  <button
                    onClick={handleEditCancel}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors text-sm font-medium"
                  >
                    <X className="w-4 h-4" />
                    Cancel
                  </button>
                </div>
              )}
            </div>

            {/* Account Actions */}
            <div className="bg-white rounded-lg p-6">
              <h2 className="text-lg font-bold text-[#1B3C53] mb-4">
                Account Actions
              </h2>
              <div className="space-y-3">
                <button
                  onClick={onLogout}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-[#456882] text-white rounded-md hover:bg-[#1B3C53] transition-colors text-sm font-medium"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors text-sm font-medium"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete Account
                </button>
              </div>
            </div>
          </div>

          {isChangingPassword && (
            <ChangePasswordModal
              isOpen={isChangingPassword}
              onClose={() => setIsChangingPassword(false)}
              onSubmit={handlePasswordChange}
            />
          )}

          {showDeleteConfirm && (
            <>
              {isDeleting ? (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                  <Loader />
                </div>
              ) : (
                <ConfirmModal
                  title="Delete Account"
                  message="Are you sure you want to delete your account? This action cannot be undone and all your data will be permanently removed."
                  confirmText="Yes, Delete Account"
                  cancelText="Cancel"
                  confirmColor="red"
                  onConfirm={handleDeleteAccount}
                  onCancel={() => setShowDeleteConfirm(false)}
                />
              )}
            </>
          )}
        </div>
      )}
    </>
  );
};
