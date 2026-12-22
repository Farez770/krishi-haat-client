"use client";

import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Avatar,
  Button,
  Chip,
  ListBox,
  Modal,
  Select,
  Spinner,
  Table,
  toast,
} from "@heroui/react";
import {
  FiHome,
  FiLoader,
  FiMail,
  FiPhone,
  FiRefreshCw,
  FiUser,
  FiUserCheck,
  FiUserX,
  FiUsers,
} from "react-icons/fi";
import { apiFetch } from "@/lib/api";

type ManagedUser = {
  _id: string;
  name: string | null;
  email: string | null;
  image: string | null;
  role: string | null;
  district: string | null;
  phone: string | null;
  farmName: string | null;
  isVerified: boolean;
  createdAt: string | null;
};

type RoleFilter = "all" | "user" | "operator" | "admin";

const ROLE_FILTER_OPTIONS: { key: RoleFilter; label: string }[] = [
  { key: "all", label: "All Roles" },
  { key: "user", label: "User" },
  { key: "operator", label: "Operator" },
  { key: "admin", label: "Admin" },
];

const columnClass =
  "whitespace-nowrap bg-green-50/80 text-green-900/75";

function getUsersEndpoint(role: RoleFilter) {
  return role === "all" ? "/admin/users" : `/admin/users?role=${role}`;
}

function getErrorMessage(error: unknown) {
  return error instanceof Error && error.message
    ? error.message
    : "Could not load users.";
}

function getInitials(name?: string | null) {
  const parts = name?.trim().split(/\s+/).filter(Boolean) ?? [];

  return parts
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

function formatJoinedDate(value?: string | null) {
  if (!value) return "Not available";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not available";

  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function getRoleLabel(role?: string | null) {
  const normalized = role?.trim().toLowerCase();

  if (!normalized || normalized === "user") return "User";
  if (normalized === "operator") return "Operator";
  if (normalized === "admin") return "Admin";

  return role?.trim() || "User";
}

function getRoleChipColor(role?: string | null) {
  const normalized = role?.trim().toLowerCase();

  if (normalized === "admin") return "accent" as const;
  if (normalized === "operator") return "warning" as const;
  return "default" as const;
}

export default function AdminUsers() {
  const [users, setUsers] = useState<ManagedUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("all");
  const [statusUser, setStatusUser] = useState<ManagedUser | null>(null);

  async function loadUsers() {
    setLoading(true);
    setError(null);

    try {
      const data = await apiFetch<ManagedUser[]>(
        getUsersEndpoint(roleFilter),
      );
      setUsers(Array.isArray(data) ? data : []);
    } catch (caughtError) {
      setError(getErrorMessage(caughtError));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let cancelled = false;

    async function loadFilteredUsers() {
      setLoading(true);
      setError(null);

      try {
        const data = await apiFetch<ManagedUser[]>(
          getUsersEndpoint(roleFilter),
        );
        if (!cancelled) setUsers(Array.isArray(data) ? data : []);
      } catch (caughtError) {
        if (!cancelled) setError(getErrorMessage(caughtError));
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadFilteredUsers();

    return () => {
      cancelled = true;
    };
  }, [roleFilter]);

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="rounded-[24px] bg-[#14532d] p-6 text-white sm:p-8">
        <p className="flex items-center gap-2 text-sm font-medium text-lime-200">
          <FiUsers className="size-4" aria-hidden />
          Admin · User management
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
          Manage Users
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-6 text-lime-50/85">
          Review registered buyers, operators, and admins. Verified operators
          can create harvest batches for buyers to pre-order.
        </p>
      </div>

      {/* Role filter */}
      <div className="rounded-2xl border border-green-900/10 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-green-950">
              Filter by role
            </p>
            <p className="mt-0.5 text-xs text-gray-700">
              Show buyers, operators, or admins.
            </p>
          </div>

          <div className="w-full sm:w-56">
            <Select
              name="role"
              fullWidth
              aria-label="Filter users by role"
              value={roleFilter}
              onChange={(key) => {
                if (key) setRoleFilter(String(key) as RoleFilter);
              }}
            >
              <Select.Trigger>
                <Select.Value />
                <Select.Indicator />
              </Select.Trigger>
              <Select.Popover>
                <ListBox>
                  {ROLE_FILTER_OPTIONS.map((option) => (
                    <ListBox.Item
                      key={option.key}
                      id={option.key}
                      textValue={option.label}
                    >
                      {option.label}
                      <ListBox.ItemIndicator />
                    </ListBox.Item>
                  ))}
                </ListBox>
              </Select.Popover>
            </Select>
          </div>
        </div>
      </div>

      {/* Loading state */}
      {loading ? (
        <div className="rounded-2xl border border-green-900/10 bg-white p-6 shadow-sm sm:p-8">
          <div
            role="status"
            aria-live="polite"
            className="flex flex-col items-center justify-center gap-3 py-10 text-center"
          >
            <Spinner size="lg" color="current" className="text-green-700" aria-hidden />
            <p className="text-sm font-medium text-green-900">Loading users...</p>
          </div>
        </div>
      ) : error ? (
        /* Error state */
        <div className="rounded-2xl border border-green-900/10 bg-white p-6 shadow-sm sm:p-8">
          <Alert status="danger" className="rounded-xl">
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Title>Could not load users</Alert.Title>
              <Alert.Description>{error}</Alert.Description>
            </Alert.Content>
          </Alert>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={loadUsers}
            className="mt-4 rounded-lg border-green-300 text-green-800"
          >
            <FiRefreshCw aria-hidden />
            Try Again
          </Button>
        </div>
      ) : users.length === 0 ? (
        /* Empty state */
        <div className="rounded-2xl border border-green-900/10 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col items-center rounded-xl border border-dashed border-green-300 bg-green-50/60 px-4 py-10 text-center">
            <span className="grid size-12 place-items-center rounded-2xl bg-green-100 text-green-800">
              <FiUsers className="size-5" aria-hidden />
            </span>
            <h2 className="mt-3 text-base font-semibold text-green-950">
              No users yet
            </h2>
            <p className="mt-1 max-w-md text-sm leading-6 text-gray-700">
              No user accounts were found. Once people register, they will
              appear in this table.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={loadUsers}
              className="mt-4 rounded-lg border-green-300 text-green-800"
            >
              <FiRefreshCw aria-hidden />
              Refresh list
            </Button>
          </div>
        </div>
      ) : (
        /* Users table */
        <div className="overflow-hidden rounded-2xl border border-green-900/10 bg-white shadow-sm [&_.table__cell]:px-2 [&_.table__column]:px-2">
          <Table variant="secondary">
            <Table.ScrollContainer>
              <Table.Content aria-label="Users list" className="min-w-[880px]">
                <Table.Header>
                  <Table.Column isRowHeader className={columnClass}>
                    User
                  </Table.Column>
                  <Table.Column className={columnClass}>Role</Table.Column>
                  <Table.Column className={columnClass}>District</Table.Column>
                  <Table.Column className={columnClass}>Joined</Table.Column>
                  <Table.Column className={columnClass}>
                    Farm &amp; Phone
                  </Table.Column>
                  <Table.Column className={columnClass}>
                    Verification
                  </Table.Column>
                  <Table.Column className={`${columnClass} text-right`}>
                    Actions
                  </Table.Column>
                </Table.Header>

                <Table.Body>
                  {users.map((user) => {
                    const displayName = user.name?.trim() || "Unnamed user";
                    const avatarImage = user.image?.trim() || null;
                    const initials = getInitials(user.name);
                    const role = user.role?.trim().toLowerCase() || "user";
                    const isOperator = role === "operator";
                    const farmName = user.farmName?.trim();
                    const phone = user.phone?.trim();

                    return (
                      <Table.Row key={user._id} id={user._id}>
                        <Table.Cell className="font-normal">
                          <div className="flex items-center gap-2.5">
                            <Avatar
                              size="md"
                              className="size-10 shrink-0 rounded-full bg-green-700"
                            >
                              {avatarImage ? (
                                <Avatar.Image
                                  src={avatarImage}
                                  alt={displayName}
                                  className="object-cover"
                                />
                              ) : null}
                              <Avatar.Fallback className="rounded-full bg-green-700 text-sm font-bold text-white">
                                {initials || <FiUser className="size-4" aria-hidden />}
                              </Avatar.Fallback>
                            </Avatar>

                            <div className="min-w-[8.5rem] max-w-[14rem]">
                              <p className="font-semibold text-green-950">
                                {displayName}
                              </p>
                              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-gray-700">
                                <FiMail className="size-3.5 shrink-0" aria-hidden />
                                <span className="break-all">
                                  {user.email?.trim() || "No email provided"}
                                </span>
                              </p>
                            </div>
                          </div>
                        </Table.Cell>

                        <Table.Cell>
                          <Chip
                            color={getRoleChipColor(user.role)}
                            variant="soft"
                            className="font-semibold"
                          >
                            {getRoleLabel(user.role)}
                          </Chip>
                        </Table.Cell>

                        <Table.Cell className="whitespace-nowrap text-gray-700">
                          {user.district?.trim() || (
                            <span className="text-gray-600">Not provided</span>
                          )}
                        </Table.Cell>

                        <Table.Cell className="whitespace-nowrap text-gray-700">
                          {formatJoinedDate(user.createdAt)}
                        </Table.Cell>

                        <Table.Cell className="text-gray-700">
                          {isOperator ? (
                            <div className="min-w-[7rem] space-y-1">
                              <p className="flex items-center gap-1.5 text-sm">
                                <FiHome
                                  className="size-3.5 shrink-0 text-green-700"
                                  aria-hidden
                                />
                                <span>{farmName || "Farm not provided"}</span>
                              </p>
                              <p className="flex items-center gap-1.5 text-xs text-gray-700">
                                <FiPhone className="size-3.5 shrink-0" aria-hidden />
                                <span>{phone || "Phone not provided"}</span>
                              </p>
                            </div>
                          ) : (
                            <span className="text-gray-600">—</span>
                          )}
                        </Table.Cell>

                        <Table.Cell>
                          {isOperator ? (
                            <Chip
                              color={user.isVerified ? "success" : "warning"}
                              variant="soft"
                              className="font-semibold"
                            >
                              {user.isVerified ? "Verified" : "Unverified"}
                            </Chip>
                          ) : (
                            <span className="whitespace-nowrap text-xs text-gray-600">
                              Not applicable
                            </span>
                          )}
                        </Table.Cell>

                        <Table.Cell>
                          {isOperator ? (
                            <div className="flex justify-end">
                              <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => setStatusUser(user)}
                                aria-label={`${
                                  user.isVerified ? "Unverify" : "Verify"
                                } ${displayName}`}
                                className={
                                  user.isVerified
                                    ? "rounded-lg border border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100"
                                    : "rounded-lg border border-green-200 bg-green-50 text-green-700 hover:bg-green-100"
                                }
                              >
                                {user.isVerified ? (
                                  <FiUserX aria-hidden />
                                ) : (
                                  <FiUserCheck aria-hidden />
                                )}
                                {user.isVerified ? "Unverify" : "Verify"}
                              </Button>
                            </div>
                          ) : (
                            <div className="text-right text-gray-600">—</div>
                          )}
                        </Table.Cell>
                      </Table.Row>
                    );
                  })}
                </Table.Body>
              </Table.Content>
            </Table.ScrollContainer>
          </Table>
        </div>
      )}

      {statusUser ? (
        <UserVerificationModal
          key={statusUser._id}
          user={statusUser}
          onClose={() => setStatusUser(null)}
          onUpdated={loadUsers}
        />
      ) : null}
    </div>
  );
}

type UserVerificationModalProps = {
  user: ManagedUser;
  onClose: () => void;
  onUpdated: () => void | Promise<void>;
};

// One reusable confirmation modal for both Verify and Unverify.
function UserVerificationModal({
  user,
  onClose,
  onUpdated,
}: UserVerificationModalProps) {
  const isUnverifying = user.isVerified;
  const actionLabel = isUnverifying ? "Unverify" : "Verify";
  const displayName = user.name?.trim() || "Unnamed user";
  const avatarImage = user.image?.trim() || null;
  const initials = getInitials(user.name);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submittingRef = useRef(false);

  function handleOpenChange(open: boolean) {
    // Do not dismiss the modal while the verification request is running.
    if (!open && isSubmitting) return;
    if (!open) onClose();
  }

  async function handleConfirm() {
    if (submittingRef.current) return;

    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      await apiFetch<{ message?: string }>(
        `/admin/users/${user._id}/${isUnverifying ? "unverify" : "verify"}`,
        { method: "PATCH" },
      );

      toast.success(
        isUnverifying
          ? "Operator unverified successfully."
          : "Operator verified successfully.",
      );
      onClose();
      await onUpdated();
    } catch (caughtError) {
      toast.danger(
        caughtError instanceof Error && caughtError.message
          ? caughtError.message
          : "Could not update the operator verification. Please try again.",
      );
      // Keep the modal open so the admin can try again.
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <Modal>
      <Modal.Backdrop
        isOpen
        onOpenChange={handleOpenChange}
        isDismissable={!isSubmitting}
        isKeyboardDismissDisabled={isSubmitting}
        variant="blur"
      >
        <Modal.Container size="md" placement="center" scroll="inside">
          <Modal.Dialog className="max-h-[calc(100dvh-2rem)] sm:max-w-md">
            <Modal.CloseTrigger isDisabled={isSubmitting} />

            <Modal.Header>
              <Modal.Icon
                className={
                  isUnverifying
                    ? "bg-amber-100 text-amber-700"
                    : "bg-green-100 text-green-800"
                }
              >
                {isUnverifying ? (
                  <FiUserX className="size-5" aria-hidden />
                ) : (
                  <FiUserCheck className="size-5" aria-hidden />
                )}
              </Modal.Icon>
              <Modal.Heading>{actionLabel} this operator?</Modal.Heading>
              <p className="text-sm leading-6 text-gray-700">
                {isUnverifying
                  ? "Unverified operators cannot create new harvest batches until an admin verifies them again."
                  : "Verified operators can create harvest batches for buyers to pre-order."}
              </p>
            </Modal.Header>

            <Modal.Body>
              <div className="rounded-xl border border-green-900/10 bg-green-50/60 p-3">
                <div className="flex items-center gap-3">
                  <Avatar
                    size="md"
                    className="size-12 shrink-0 rounded-full bg-green-700"
                  >
                    {avatarImage ? (
                      <Avatar.Image
                        src={avatarImage}
                        alt={displayName}
                        className="object-cover"
                      />
                    ) : null}
                    <Avatar.Fallback className="rounded-full bg-green-700 text-sm font-bold text-white">
                      {initials || <FiUser className="size-4" aria-hidden />}
                    </Avatar.Fallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-green-950">
                      {displayName}
                    </p>
                    <p className="truncate text-xs text-gray-700">
                      {user.email?.trim() || "No email provided"}
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-3 text-sm leading-6 text-gray-700">
                {isUnverifying ? (
                  <>
                    Are you sure you want to unverify{" "}
                    <span className="font-semibold text-green-950">
                      {displayName}
                    </span>
                    ? They will no longer be able to create new harvest batches.
                  </>
                ) : (
                  <>
                    Are you sure you want to verify{" "}
                    <span className="font-semibold text-green-950">
                      {displayName}
                    </span>
                    ? They will be able to create harvest batches right away.
                  </>
                )}
              </p>
            </Modal.Body>

            <Modal.Footer className="flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button
                slot="close"
                variant="secondary"
                isDisabled={isSubmitting}
                className="w-full rounded-xl sm:w-auto"
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={handleConfirm}
                isDisabled={isSubmitting}
                aria-busy={isSubmitting}
                className={
                  isUnverifying
                    ? "w-full rounded-xl bg-amber-600 text-white sm:w-auto"
                    : "w-full rounded-xl bg-green-800 text-white sm:w-auto"
                }
              >
                {isSubmitting ? (
                  <>
                    <FiLoader className="animate-spin" aria-hidden />
                    Updating...
                  </>
                ) : (
                  <>
                    {isUnverifying ? (
                      <FiUserX aria-hidden />
                    ) : (
                      <FiUserCheck aria-hidden />
                    )}
                    {actionLabel} Operator
                  </>
                )}
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
