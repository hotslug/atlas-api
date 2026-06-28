FROM ruby:3.4.5-slim

RUN apt-get update -qq && apt-get install -y \
  nodejs \
  npm \
  build-essential \
  libpq-dev \
  curl

WORKDIR /app

COPY Gemfile Gemfile.lock ./
RUN bundle install

COPY package.json ./
RUN npm install

COPY . .

RUN bundle exec rails assets:precompile RAILS_ENV=production

EXPOSE 3000

CMD ["bundle", "exec", "rails", "server", "-b", "0.0.0.0", "-e", "production"]
