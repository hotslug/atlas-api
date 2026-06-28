Rails.application.routes.draw do
  root to: "pages#landing"
  get "dashboard", to: "pages#dashboard"
end
