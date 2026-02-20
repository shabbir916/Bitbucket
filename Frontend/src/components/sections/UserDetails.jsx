const UserDetails = ({ register, errors }) => {
  return (
    <section className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold">User Details</h2>
        <p className="text-sm text-slate-500 italic">
          (Please fill in your basic information)
        </p>
      </div>

      <hr className="border-slate-300" />

      <div className="bg-white p-6 rounded-xl border shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium">
              First Name <span className="text-red-500 text-lg">*</span>
            </label>
            <input
              {...register("F_name", {
                required: "First name is required",
              })}
              className="w-full rounded-lg border focus:border-blue-500 px-3 py-2 focus:outline-none "
              placeholder="Enter first name"
            />
            {errors?.F_name && (
              <p className="text-xs text-red-500">{errors.F_name.message}</p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium">
              Last Name <span className="text-red-500 text-lg">*</span>
            </label>
            <input
              {...register("L_name", {
                required: "Last name is required",
              })}
              className="w-full rounded-lg border focus:border-blue-500 px-3 py-2 focus:outline-none"
              placeholder="Enter last name"
            />
            {errors?.L_name && (
              <p className="text-xs text-red-500">{errors.L_name.message}</p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium">
              Email <span className="text-red-500 text-lg">*</span>
            </label>
            <input
              type="email"
              {...register("Email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Please provide a valid email address",
                },
              })}
              className="w-full rounded-lg border focus:border-blue-500 px-3 py-2 focus:outline-none"
              placeholder="Enter email"
            />
            {errors?.Email && (
              <p className="text-xs text-red-500">{errors.Email.message}</p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium">Contact Number</label>
            <input
              type="tel"
              {...register("Contact_no", {
                pattern: {
                  value: /^\+?[0-9]{10,15}$/,
                  message: "Enter a valid contact number",
                },
              })}
              className="w-full rounded-lg border focus:border-blue-500 px-3 py-2 focus:outline-none"
              placeholder="Enter contact number"
            />
            {errors?.Contact_no && (
              <p className="text-xs text-red-500">
                {errors.Contact_no.message}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium">
              Event Name <span className="text-red-500 text-lg">*</span>
            </label>
            <input
              {...register("Event_name", {
                required: "Event name is required",
              })}
              className="w-full rounded-lg border focus:border-blue-500 px-3 py-2 focus:outline-none"
              placeholder="Enter event name"
            />
            {errors?.Event_name && (
              <p className="text-xs text-red-500">
                {errors.Event_name.message}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium">
              Event Date <span className="text-red-500 text-lg">*</span>
            </label>
            <input
              type="date"
              {...register("Event_date", {
                required: "Event date is required",
              })}
              className="w-full rounded-lg border focus:border-blue-500 px-3 py-2 focus:outline-none"
            />
            {errors?.Event_date && (
              <p className="text-xs text-red-500">
                {errors.Event_date.message}
              </p>
            )}
          </div>

          <div className="space-y-1 md:col-span-2">
            <label className="text-sm font-medium">Company Name</label>
            <input
              {...register("Company_name")}
              className="w-full rounded-lg border focus:border-blue-500 px-3 py-2 focus:outline-none"
              placeholder="Enter company name"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default UserDetails;
