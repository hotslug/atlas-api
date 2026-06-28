Rails.application.routes.draw do
  root to: "pages#landing"
  get "playground", to: "pages#playground"
end
